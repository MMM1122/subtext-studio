export type Values = Record<string, number>;
export const families = ["linear", "nonlinear", "interaction", "threshold", "bayes", "appraisal"] as const;
export type Family = (typeof families)[number];
export const pairs = ["ID", "MA", "CD", "IX", "EO"] as const;
export const bound = (v: number) => Math.max(0, Math.min(10, v));
export const precision = (n: number) => Math.round(n * 100) / 100;
export function posterior(prior: number, likelihoodRatio: number) {
  return (prior * likelihoodRatio) / (1 - prior + prior * likelihoodRatio);
}
// Scale is illustrative. Centered interaction terms are zero at the midpoint.
export function simulate(v: Values, family: Family, p: Values, pair: string) {
  const { D, E, I, M, A, C, P, X, R } = v;
  const interaction = ((v[pair[0]] - 5) * (v[pair[1]] - 5)) / 5;
  const demand = family === "appraisal" ? D * (1 - C / 14) * (1 - I / 20) : D;
  const difficulty = family === "nonlinear" ? demand ** 2 / 10 : family === "threshold" ? Math.max(0, demand - p.cut) : demand;
  const term = family === "interaction" ? p.cross * interaction : 0;
  const S = bound(p.cost * difficulty + 0.18 * E + 0.35 * P + 0.26 * X - p.relief * I - 0.15 * C - 0.1 * A - 0.06 * M - term);
  const J = bound(
    1 +
      p.interest * I +
      0.18 * M +
      0.12 * A +
      0.14 * C -
      0.13 * X -
      0.1 * P -
      0.05 * E -
      0.2 * (family === "linear" ? D : Math.abs(D - C)) +
      term,
  );
  const raw = p.reward * R + 0.25 * M + 0.25 * A + 0.55 * J - p.burden * S;
  const W = family === "bayes" ? 10 * posterior(p.prior, Math.exp((raw - 5) / 3)) : bound(raw);
  return { S: precision(S), J: precision(J), W: precision(W) };
}
export function utility({ outcome, intrinsic, information, effort, harm, opportunity }: Values) {
  return precision(outcome + intrinsic + information - effort - harm - opportunity);
}
export function factorial(seed: number, n: number, interest: number, meaning: number, interaction: number, noise: number) {
  let state = seed;
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const rows = Array.from({ length: 4 * n }, (_, i) => {
    const group = Math.floor(i / n),
      I = group >> 1,
      M = group % 2;
    const y = 2 + interest * I + meaning * M + interaction * I * M + (random() - 0.5) * noise;
    return { group: "ABCD"[group], I, M, y };
  });
  const means = Array.from({ length: 4 }, (_, i) => rows.slice(i * n, (i + 1) * n).reduce((a, b) => a + b.y, 0) / n);
  const [a, b, c, d] = means;
  const beta = [a, c - a, b - a, d - c - b + a];
  const fitted = rows.map(({ I, M }) => beta[0] + beta[1] * I + beta[2] * M + beta[3] * I * M);
  const error = rows.reduce((s, row, i) => s + (row.y - fitted[i]) ** 2, 0) / (4 * n - 4);
  return { rows, means, beta, fitted, variance: (4 * error) / n };
}
