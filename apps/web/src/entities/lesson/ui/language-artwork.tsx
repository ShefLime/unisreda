import s from './styles.module.css';
export const LanguageArtwork = ({
  kind,
  labels,
}: {
  kind: 'argument' | 'compromise' | 'follow-up';
  labels: readonly string[];
}) => (
  <svg viewBox="0 0 720 240" className={s.artwork}>
    {kind === 'argument' ? (
      <>
        <ellipse className={s.paper} cx="194" cy="153" rx="134" ry="54" />
        <path className={s.axis} d="M90 198v16m208-16v16" />
        <path
          className={s.paper}
          d="M42 20h270v70H94l-28 20V90H42zM374 100h300v86H434l-28 22v-22h-32z"
        />
        <text className={s.label} x="64" y="65">
          {labels[0]}
        </text>
        <text className={s.label} x="398" y="154">
          {labels[1]}
        </text>
        <path className={s.curve} d="m150 139 45 25 47-25M150 139l44-24 48 24" />
      </>
    ) : kind === 'compromise' ? (
      <>
        <path
          className={s.curve}
          d="M40 58C230 58 202 180 360 180S500 58 680 58M40 188c182 0 162-122 320-122S504 188 680 188"
        />
        <rect className={s.paper} x="216" y="84" width="288" height="78" rx="39" />
        <text className={s.label} x="254" y="132">
          {labels[1]}
        </text>
        <text className={s.phrase} x="26" y="36">
          {labels[0]}
        </text>
        <text className={s.phrase} x="482" y="224">
          {labels[2]}
        </text>
      </>
    ) : (
      <>
        <rect className={s.paper} x="42" y="32" width="224" height="176" rx="12" />
        <path className={s.axis} d="M42 77h224M92 20v28m124-28v28" />
        {[88, 145, 202].map((x) => (
          <g key={x}>
            <rect className={s.guide} x={x} y="104" width="22" height="22" rx="3" />
            <path className={s.curve} d={`m${x + 3} 114 6 6 12-14`} />
          </g>
        ))}
        {[66, 124, 182].map((y, i) => (
          <g key={y}>
            <circle className={s.paper} cx="334" cy={y} r="15" />
            <path className={s.curve} d={`m327 ${y} 5 5 10-12`} />
            <text className={s.label} x="370" y={y + 9}>
              {labels[i]}
            </text>
          </g>
        ))}
      </>
    )}
  </svg>
);
