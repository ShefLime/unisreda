import s from './styles.module.css';
export const LearningIllustration = ({
  variant,
  labels,
}: {
  variant: 'graph' | 'reasoning' | 'conversation';
  labels: readonly string[];
}) => (
  <div
    className={[s.learningIllustration, s[`illustration-${variant}`]].join(' ')}
    aria-hidden="true"
  >
    <svg viewBox="0 0 720 240" fill="none">
      {variant === 'graph' ? (
        <>
          <path
            className={s.illustrationGuide}
            d="M400 20v200M460 20v200M520 20v200M580 20v200M640 20v200M370 60h310M370 120h310M370 180h310"
          />
          <path d="M380 200h300m-150 14V20m-6 8 6-8 6 8m136 166 8 6-8 6" />
          <path className={s.illustrationMain} d="M416 26Q530 374 644 26M510 240l122-124" />
          <circle cx="568" cy="181" r="6" className={s.illustrationPoint} />
          <text x="32" y="104">
            {labels[0]}
          </text>
          <text className={s.illustrationSecondary} x="32" y="154">
            {labels[1]}
          </text>
        </>
      ) : variant === 'reasoning' ? (
        <>
          <path d="M212 120h36m-8-8 12 8-12 8M460 120h36m-8-8 12 8-12 8" />
          {[24, 268, 512].map((x, i) => (
            <g key={x}>
              <rect className={s.illustrationSheet} x={x} y="40" width="184" height="160" rx="12" />
              <path className={s.illustrationGuide} d={`M${x + 24} 76h70m-70 18h100`} />
              <text className={s.illustrationNode} x={x + 24} y="150">
                {labels[i]}
              </text>
            </g>
          ))}
        </>
      ) : (
        <>
          <path
            className={s.illustrationSheet}
            d="M36 34h360v102H102l-40 28v-28H36zM328 146h348v66H414l-30 16v-16h-56z"
          />
          <text x="64" y="98">
            {labels[0]}
          </text>
          <text className={s.illustrationSecondary} x="356" y="190">
            {labels[1]}
          </text>
          <path
            className={s.illustrationGuide}
            d="M468 44h176m-176 22h120m-120 22h150M48 200h190"
          />
        </>
      )}
    </svg>
  </div>
);
