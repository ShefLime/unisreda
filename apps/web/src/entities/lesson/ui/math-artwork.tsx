import s from './styles.module.css';
const frames = {
  chain: {
    fn: (x: number) => Math.sin(x * x),
    min: -2.2,
    max: 2.2,
    y: 1.6,
    formula: 'y = sin(x²)',
    detail: 'y′ = 2x cos(x²)',
  },
  product: {
    fn: (x: number) => x * Math.sin(x),
    min: -0.3,
    max: 6.6,
    y: 6,
    formula: 'y = x · sin x',
    detail: 'y′ = sin x + x cos x',
  },
  function: {
    fn: (x: number) => x ** 3 - 3 * x,
    min: -2.1,
    max: 2.1,
    y: 4,
    formula: 'y = x³ − 3x',
    detail: 'y′ = 3x² − 3',
  },
};
export const MathArtwork = ({ kind }: { kind: keyof typeof frames }) => {
  const frame = frames[kind];
  const px = (x: number) => 360 + ((x - frame.min) / (frame.max - frame.min)) * 326;
  const py = (y: number) => 120 - (y / frame.y) * 88;
  const curve = Array.from({ length: 151 }, (_, i) => {
    const x = frame.min + ((frame.max - frame.min) * i) / 150;
    return `${i ? 'L' : 'M'}${px(x).toFixed(2)} ${py(frame.fn(x)).toFixed(2)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 720 240" className={s.artwork}>
      <path
        className={s.guide}
        d="M390 24v192M440 24v192M490 24v192M540 24v192M590 24v192M640 24v192M354 60h340M354 180h340"
      />
      <path className={s.axis} d={`M350 120h350m-10-6 10 6-10 6M${px(0)} 220V20m-6 8 6-8 6 8`} />
      <path className={s.curve} d={curve} />
      {kind === 'function' &&
        [-1, 1].map((x) => (
          <g key={x}>
            <path
              className={s.guide}
              strokeDasharray="5 5"
              d={`M${px(x)} 120V${py(frame.fn(x))}`}
            />
            <circle className={s.point} cx={px(x)} cy={py(frame.fn(x))} r="6" />
          </g>
        ))}
      <text className={s.formula} x="28" y="100">
        {frame.formula}
      </text>
      <text className={s.formulaDetail} x="28" y="150">
        {frame.detail}
      </text>
    </svg>
  );
};
