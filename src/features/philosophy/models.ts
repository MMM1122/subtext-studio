/**
 * Conceptual models for the Mathematical Modeling workspace.
 *
 * Every coefficient here is an ILLUSTRATIVE default chosen to make the shape of a
 * hypothesis visible. None is an empirical estimate. All simulated data is synthetic.
 */

export const MODEL_VARS = ["D", "E", "I", "M", "A", "C", "P", "X", "R", "Q"] as const;
export type ModelVar = (typeof MODEL_VARS)[number];
export type Inputs = Record<ModelVar, number>; // each in [0, 1]

export const MODEL_KINDS = ["linear", "interaction", "nonlinear", "threshold", "bayesian"] as const;
export type ModelKind = (typeof MODEL_KINDS)[number];

export interface Weights {
  // suffering S
  sD: number; sE: number; sP: number; sX: number; sI: number; sM: number; sA: number; sC: number;
  // enjoyment J
  jI: number; jC: number; jA: number; jD: number; jX: number; jP: number;
  // willingness W
  wS: number; wJ: number; wM: number; wA: number; wR: number;
  // interactions
  gID: number; gCD: number; gIX: number; gMA: number; gEQ: number;
  // threshold
  theta0: number; thetaC: number; thetaI: number;
}

export const DEFAULT_INPUTS: Inputs = { D: 0.8, E: 0.8, I: 0.5, M: 0.5, A: 0.5, C: 0.5, P: 0.3, X: 0.4, R: 0.3, Q: 0.5 };

export const DEFAULT_WEIGHTS: Weights = {
  sD: 0.5, sE: 0.2, sP: 0.4, sX: 0.4, sI: 0.2, sM: 0.15, sA: 0.25, sC: 0.25,
  jI: 0.6, jC: 0.3, jA: 0.2, jD: 0.1, jX: 0.3, jP: 0.2,
  wS: 0.6, wJ: 0.6, wM: 0.3, wA: 0.2, wR: 0.3,
  gID: 0.6, gCD: 0.4, gIX: 0.4, gMA: 0.3, gEQ: 0.5,
  theta0: 0.3, thetaC: 0.4, thetaI: 0.3,
};

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

export interface Output {
  S: number;
  J: number;
  W: number;
}

function linearS(v: Inputs, w: Weights) {
  return w.sD * v.D + w.sE * v.E + w.sP * v.P + w.sX * v.X - w.sI * v.I - w.sM * v.M - w.sA * v.A - w.sC * v.C;
}
function linearJ(v: Inputs, w: Weights) {
  return w.jI * v.I + w.jC * v.C + w.jA * v.A + w.jD * v.D - w.jX * v.X - w.jP * v.P;
}
function willingness(S: number, J: number, v: Inputs, w: Weights) {
  return clamp01(0.3 - w.wS * S + w.wJ * J + w.wM * v.M + w.wA * v.A + w.wR * v.R);
}

export function evaluate(kind: ModelKind, v: Inputs, w: Weights): Output {
  let S: number;
  let J: number;
  switch (kind) {
    case "linear":
      S = clamp01(linearS(v, w));
      J = clamp01(linearJ(v, w));
      break;
    case "interaction":
      // Interest and competence buffer difficulty; pressure undermines interest; meaning×autonomy reduces S; effort×expected discovery raises J.
      S = clamp01(linearS(v, w) - w.gID * v.I * v.D - w.gCD * v.C * v.D + w.gIX * v.I * v.X - w.gMA * v.M * v.A);
      J = clamp01(linearJ(v, w) + w.gEQ * v.E * v.Q - w.gIX * v.I * v.X);
      break;
    case "nonlinear":
      S = sigmoid(6 * (linearS(v, w) - 0.2));
      J = sigmoid(6 * (linearJ(v, w) - 0.4));
      break;
    case "threshold": {
      // Suffering appears only when difficulty exceeds a threshold raised by competence and interest.
      const theta = w.theta0 + w.thetaC * v.C + w.thetaI * v.I;
      S = clamp01((v.D - theta) * 2 + w.sP * v.P + w.sX * v.X * 0.5);
      J = clamp01(linearJ(v, w) + (v.D < theta ? 0.2 * v.D : 0));
      break;
    }
    case "bayesian": {
      // Perceived control as posterior mean of a Beta belief in success, seeded from competence.
      const p = bayesCompetence(v.C, 0, 0);
      S = clamp01(linearS({ ...v, C: p }, w) + 0.3 * (1 - p) * v.D);
      J = clamp01(linearJ({ ...v, C: p }, w));
      break;
    }
  }
  return { S, J, W: willingness(S, J, v, w) };
}

/** Beta(α, β) belief in success; prior strength 4 centred on competence. */
export function bayesCompetence(c: number, successes: number, failures: number) {
  const a = 1 + 4 * c + successes;
  const b = 1 + 4 * (1 - c) + failures;
  return a / (a + b);
}

/** Posterior mean after each attempt in a sequence of outcomes (true = success). */
export function bayesTrajectory(c: number, outcomes: boolean[]) {
  const out: { t: number; p: number }[] = [{ t: 0, p: bayesCompetence(c, 0, 0) }];
  let s = 0;
  let f = 0;
  outcomes.forEach((o, i) => {
    if (o) s++;
    else f++;
    out.push({ t: i + 1, p: bayesCompetence(c, s, f) });
  });
  return out;
}

/** One-at-a-time sensitivity: change in S, J, W when each input moves ±delta. */
export function sensitivity(kind: ModelKind, v: Inputs, w: Weights, delta = 0.2) {
  return MODEL_VARS.map((k) => {
    const lo = evaluate(kind, { ...v, [k]: clamp01(v[k] - delta) }, w);
    const hi = evaluate(kind, { ...v, [k]: clamp01(v[k] + delta) }, w);
    return { k, S: hi.S - lo.S, J: hi.J - lo.J, W: hi.W - lo.W };
  });
}

/** Sweep one variable, for two levels of a moderator (interaction plot). */
export function sweep(kind: ModelKind, v: Inputs, w: Weights, x: ModelVar, moderator: ModelVar, out: keyof Output, steps = 11) {
  return Array.from({ length: steps }, (_, i) => {
    const xv = i / (steps - 1);
    return {
      x: Math.round(xv * 100) / 100,
      low: evaluate(kind, { ...v, [x]: xv, [moderator]: 0.15 }, w)[out],
      high: evaluate(kind, { ...v, [x]: xv, [moderator]: 0.85 }, w)[out],
    };
  });
}

/* ---------------- Synthetic data ---------------- */

/** Deterministic PRNG (mulberry32) so synthetic runs are reproducible. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gaussian(r: () => number) {
  const u = Math.max(r(), 1e-9);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/** Synthetic agents drawn uniformly, passed through the model with noise. */
export function syntheticAgents(kind: ModelKind, w: Weights, n: number, seed: number, noise = 0.05) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    const v = Object.fromEntries(MODEL_VARS.map((k) => [k, r()])) as Inputs;
    const o = evaluate(kind, v, w);
    return { ...v, S: clamp01(o.S + noise * gaussian(r)), J: clamp01(o.J + noise * gaussian(r)), W: o.W };
  });
}

/* ---------------- Regression (OLS) ---------------- */

/** Ordinary least squares via normal equations. X rows should include the intercept column. */
export function ols(X: number[][], y: number[]): number[] {
  const k = X[0].length;
  const XtX = Array.from({ length: k }, () => new Array(k).fill(0));
  const Xty = new Array(k).fill(0);
  for (let r = 0; r < X.length; r++) {
    for (let i = 0; i < k; i++) {
      Xty[i] += X[r][i] * y[r];
      for (let j = 0; j < k; j++) XtX[i][j] += X[r][i] * X[r][j];
    }
  }
  // Gauss–Jordan elimination
  const M = XtX.map((row, i) => [...row, Xty[i]]);
  for (let c = 0; c < k; c++) {
    let p = c;
    for (let r = c + 1; r < k; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c];
    if (Math.abs(d) < 1e-12) throw new Error("Design matrix is singular.");
    for (let j = c; j <= k; j++) M[c][j] /= d;
    for (let r = 0; r < k; r++) {
      if (r === c) continue;
      const f = M[r][c];
      for (let j = c; j <= k; j++) M[r][j] -= f * M[c][j];
    }
  }
  return M.map((row) => row[k]);
}

export interface Synthetic2x2Spec {
  n: number; // per cell
  base: number;
  interest: number; // main effect (high − low)
  meaning: number;
  interaction: number;
  sd: number;
  seed: number;
}

/** Synthetic 2×2 data and OLS fit y = b0 + b1·I + b2·M + b3·I·M. SYNTHETIC — not data. */
export function synthetic2x2(spec: Synthetic2x2Spec) {
  const r = rng(spec.seed);
  const rows: { I: number; M: number; y: number; group: string }[] = [];
  for (const I of [0, 1])
    for (const M of [0, 1])
      for (let k = 0; k < spec.n; k++)
        rows.push({ I, M, group: ["A", "B", "C", "D"][I * 2 + M], y: spec.base + spec.interest * I + spec.meaning * M + spec.interaction * I * M + spec.sd * gaussian(r) });
  const b = ols(
    rows.map((x) => [1, x.I, x.M, x.I * x.M]),
    rows.map((x) => x.y),
  );
  const means = ["A", "B", "C", "D"].map((g) => {
    const ys = rows.filter((x) => x.group === g).map((x) => x.y);
    return { group: g, mean: ys.reduce((a, c) => a + c, 0) / ys.length };
  });
  return { rows, coef: { intercept: b[0], interest: b[1], meaning: b[2], interaction: b[3] }, means };
}

/* ---------------- Decision utility ---------------- */

export const UTILITY_KEYS = ["outcome", "intrinsic", "information", "effort", "harm", "opportunity"] as const;
export type UtilityKey = (typeof UTILITY_KEYS)[number];
export type UtilityAction = { name: string } & Record<UtilityKey, number>;

/** U(a) = Outcome + Intrinsic + Information − Effort − Harm − Opportunity (illustrative). */
export function utility(a: Record<UtilityKey, number>) {
  return a.outcome + a.intrinsic + a.information - a.effort - a.harm - a.opportunity;
}
