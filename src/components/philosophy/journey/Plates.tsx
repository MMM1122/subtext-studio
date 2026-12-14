import type { ReactNode } from "react";
import type { Stage } from "@/features/philosophy/journey/stages";

const gold = "#d9b779",
  mist = "#bdd0b7",
  ink = "#192f29",
  light = "#f5e0ae";
const series = (n: number, draw: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => draw(i));
const wave = (i: number) => Math.round(100 * Math.sin(i * 17.8));

function Pines({ count, shade, base, scale }: { count: number; shade: string; base: number; scale: number }) {
  return (
    <g fill={shade}>
      {series(count, (i) => {
        const x = (i * 240) / (count - 1);
        const h = Math.round(scale * (0.32 + Math.abs(x - 144) / 150) * (68 + wave(i) * 0.25));
        return (
          <path
            key={i}
            transform={"translate(" + x + " " + base + ") scale(" + h / 100 + ")"}
            d="M0 -100L-10 -63L-5 -65L-16 -37L-9 -40L-23 0H23L9 -40L16 -37L5 -65L10 -63Z"
          />
        );
      })}
    </g>
  );
}
function Solitude() {
  return (
    <>
      <rect width="240" height="120" fill="#7d9482" />
      <circle cx="146" cy="40" r="23" fill={light} />
      <path fill="#526f62" d="M0 19L41 41L63 38L91 49L130 56L153 53L206 34L240 38V73H0Z" />
      <Pines count={79} shade="#365549" scale={0.44} base={74} />
      <path fill="#49695c" d="M0 73H240V120H0Z" />
      <Pines count={25} shade={ink} scale={0.94} base={77} />
      <path d="M0 72L119 77L36 81L0 94ZM240 68L173 77L240 83Z" fill={ink} />
      <g strokeWidth=".85">
        {series(40, (i) => (
          <path
            key={i}
            stroke={i % 3 ? mist : ink}
            opacity=".65"
            d={"M" + (107 + wave(i)) + " " + (79 + (i % 36)) + "h" + ((i % 8) * 5 + 3)}
          />
        ))}
        {series(12, (i) => (
          <path key={i} stroke={light} d={"M" + (142 + wave(i) * 0.063) + " " + (77 + i * 3.4) + "h" + (16 - i)} />
        ))}
      </g>
      <path fill={ink} d="M0 67L8 71L14 87L28 93L39 109L95 120H0ZM240 79L228 90L220 92L202 110L163 120H240Z" />
    </>
  );
}
function Collision() {
  return (
    <>
      <rect width="240" height="120" fill="#20332e" />
      <path fill="#9ba990" d="M0 0H60L190 120H143Z" />
      <path fill="#546e62" d="M240 0H155L72 120H158Z" />
      <path fill="#cfb07a" d="M65 120L191 0H205L95 120Z" />
      <path fill={ink} d="M0 0L141 68L0 33ZM240 17L116 78L240 43Z" />
      <g fill="none" strokeWidth=".7">
        {series(17, (i) => (
          <path key={i} stroke={mist} d={"M" + i * 6 + " 0L" + (75 + i * 10) + " 120"} />
        ))}
        {series(16, (i) => (
          <path key={i} stroke={gold} d={"M" + (160 + i * 8) + " 0L" + i * 6 + " 120"} />
        ))}
        <circle stroke={light} cx="122" cy="62" r="40" />
        <path stroke={light} d="M122 0V120M0 62H240" />
      </g>
      <circle cx="122" cy="62" r="4" fill={light} />
    </>
  );
}
function Horizon() {
  return (
    <>
      <rect width="240" height="120" fill="#a8b29b" />
      <circle cx="82" cy="53" r="26" fill={light} />
      <path fill="#728979" d="M0 35Q55 67 128 57T240 39V80H0" />
      <path fill="#486658" d="M0 69L240 63V120H0Z" />
      <path fill={ink} d="M0 85Q142 110 240 56V120H0Z" />
      <path fill={gold} d="M87 120Q110 101 160 99T123 82Q85 74 126 70Q98 75 137 79Q239 91 173 103Q140 107 128 120Z" />
      <path d="M0 68H240M0 72H92M27 76H65M145 34q4 -3 7 1q4 -5 8 -3M162 23q4 -3 7 1q4 -5 8 -3" fill="none" stroke={light} />
      {series(13, (i) => (
        <path
          key={i}
          fill="none"
          stroke={mist}
          opacity=".5"
          strokeWidth=".65"
          d={"M0 " + (78 + i * 4) + "Q" + (64 + i * 3) + " " + (92 + i * 3) + " 240 " + (68 + i * 5)}
        />
      ))}
    </>
  );
}
function Architecture() {
  return (
    <>
      <rect width="240" height="120" fill="#355246" />
      <g fill="none" stroke="#91a794" strokeWidth=".55">
        {series(15, (i) => (
          <path key={i} d={"M" + i * 18 + " 0v120M0 " + i * 11 + "h240"} />
        ))}
        <path stroke={gold} d="M0 28L212 118M0 118L240 7M24 0V120M158 0V120" />
      </g>
      {series(4, (i) => (
        <g key={i} transform={"translate(" + i * 12 + " " + -i * 9 + ")"}>
          <path fill="#628071" stroke={mist} strokeWidth=".7" d="M36 95L96 68L178 95L117 119Z" />
          <path fill={ink} d="M36 95L117 119V127L36 103Z" />
          <path fill="#bf9c5e" d="M117 119L178 95V103L117 127Z" />
        </g>
      ))}
      <path fill={light} d="M72 68V22L89 15V62ZM134 87V41L151 34V81Z" />
      <path fill="#203b32" d="M89 15L93 16V63L89 62ZM151 34L155 35V82L151 81Z" />
      <path d="M72 22L134 41L205 17M89 15L151 34M134 41V120M205 0V120M89 15V0" stroke={gold} fill="none" />
    </>
  );
}
function Integration() {
  const points = [
    [3, 77],
    [28, 36],
    [66, 87],
    [85, 32],
    [114, 58],
    [141, 97],
    [159, 21],
    [187, 66],
    [209, 31],
    [243, 87],
    [86, 126],
    [100, -8],
    [156, 55],
    [33, 116],
  ];
  return (
    <>
      <rect width="240" height="120" fill="#243d32" />
      <g fill="none" strokeWidth=".75" stroke={mist}>
        {[19, 37, 43, 68, 84].map((r) => (
          <circle key={r} cx="114" cy="58" r={r} opacity=".52" />
        ))}
        {points.map(([x, y], i) =>
          points
            .slice(i + 1)
            .map(
              ([a, b], j) =>
                Math.hypot(x - a, y - b) < 82 && <path key={i + "-" + j} d={"M" + x + " " + y + "L" + a + " " + b} opacity=".65" />,
            ),
        )}
        <path d="M0 77L85 32L114 58L159 21L187 66L240 87M66 87L114 58L141 97L187 66" stroke={gold} strokeWidth="1.6" />
      </g>
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 4 ? 6 : i % 2 ? 3 : 4} stroke={gold} fill={i % 3 ? gold : ink} />
      ))}
    </>
  );
}
const scenes = {
  solitude: Solitude,
  collision: Collision,
  recalibration: Horizon,
  reconstruction: Architecture,
  integration: Integration,
} as const;
export function Plate({ id }: { id: Stage["id"] }) {
  const Scene = scenes[id as keyof typeof scenes];
  return (
    <svg aria-hidden="true" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice">
      <Scene />
    </svg>
  );
}
