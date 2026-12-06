import s from './styles.module.css';
export const LawArtwork = ({
  kind,
  labels,
}: {
  kind: 'treaty' | 'position' | 'note';
  labels: readonly string[];
}) => (
  <svg viewBox="0 0 720 240" className={s.artwork}>
    {kind === 'treaty' ? (
      <>
        <path
          className={s.paper}
          d="M44 34h138l30 30v146H44zM182 34v30h30M232 20h140l30 30v146H232zM372 20v30h30"
        />
        <path
          className={s.guide}
          d="M68 76h90m-90 24h116M68 154h98M256 60h82m-82 24h118m-118 24h96m-96 56h112"
        />
        <path className={s.curve} d="M68 124h116M256 136h118M428 92h28m-9-8 9 8-9 8" />
        <path className={s.axis} d="M480 50h-12v140h12m180-140h12v140h-12" />
        <text className={s.label} x="488" y="104">
          {labels[0]}
        </text>
        <text className={s.label} x="488" y="150">
          {labels[1]}
        </text>
      </>
    ) : kind === 'position' ? (
      <>
        <path
          className={s.curve}
          d="M208 36v166m-66 0h132M74 72l268-22M96 70l-46 86h92zM312 52l-46 86h92z"
        />
        <path className={s.paper} d="M48 156q48 44 96 0zM264 138q48 44 96 0z" />
        <circle className={s.point} cx="208" cy="61" r="6" />
        <text className={s.label} x="410" y="76">
          {labels[0]}
        </text>
        <path className={s.guide} d="M410 94h260M410 154h260" />
        <text className={s.label} x="410" y="136">
          {labels[1]}
        </text>
        <text className={s.label} x="410" y="196">
          {labels[2]}
        </text>
      </>
    ) : (
      <>
        <rect className={s.paper} x="56" y="22" width="256" height="196" rx="10" />
        <path className={s.guide} d="M92 62h180m-180 32h142m-142 32h180m-180 32h156m-156 32h110" />
        <path
          className={s.curve}
          d="m278 184 63-119 17 9-63 119-20 14zM338 73l17 9M396 60h24m-16-8 8 8-8 8M396 120h24M396 180h24"
        />
        {[60, 120, 180].map((y, i) => (
          <text key={y} className={s.label} x="438" y={y + 9}>
            {labels[i]}
          </text>
        ))}
      </>
    )}
  </svg>
);
