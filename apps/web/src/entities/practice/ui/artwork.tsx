import s from './styles.module.css';
export const PracticeArtwork = ({ kind }: { kind: string }) => (
  <div className={s.artwork} data-kind={kind} aria-hidden="true">
    <svg
      viewBox="0 0 560 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'cards' ? (
        <>
          <rect
            className={s.paper}
            x="72"
            y="30"
            width="122"
            height="88"
            rx="8"
            transform="rotate(-9 72 30)"
          />
          <rect className={s.paper} x="106" y="20" width="122" height="88" rx="8" />
          <path opacity=".4" d="M130 46h72m-72 18h52m-52 18h62" />
          <path strokeWidth="3" d="M250 42c52 0 70 43 22 62m-2-17 2 17 17-2" />
        </>
      ) : kind === 'task' ? (
        <>
          <path className={s.paper} d="M62 40h92l14 12h104v66H62zM62 40V24h80l14 16" />
          <path strokeWidth="3" d="M90 87h40c30 0 30-48 60-48h38" />
          <circle cx="90" cy="87" r="7" className={s.point} />
          <circle cx="228" cy="39" r="16" />
          <circle cx="228" cy="39" r="6" />
        </>
      ) : kind === 'mistakes' ? (
        <>
          <rect className={s.paper} x="64" y="20" width="158" height="102" rx="8" />
          <path opacity=".35" d="M106 44h88m-88 28h76m-76 28h88" />
          <path d="m82 39 10 10m0-10-10 10m0 23 5 5 10-12m-15 35 5 5 10-12" />
          <path strokeWidth="3" d="M250 32c66 0 72 70 16 70m10-12-12 12 12 12" />
          <path d="m294 114 7 7 16-19" />
        </>
      ) : kind === 'oral' ? (
        <>
          <rect className={s.paper} x="112" y="20" width="36" height="60" rx="18" />
          <path d="M98 59v6a32 32 0 0 0 64 0v-6m-32 38v24m-20 0h40" />
          {[34, 60, 88, 112].map((height, i) => (
            <path
              key={height}
              opacity={0.35 + i * 0.15}
              strokeWidth="5"
              d={`M${208 + i * 26} ${70 - height / 2}v${height}`}
            />
          ))}
        </>
      ) : kind === 'exam' ? (
        <>
          <path className={s.paper} d="M70 28h164v96H70zM114 16h76v24h-76z" />
          <path opacity=".4" d="M108 64h98m-98 28h72" />
          <path d="m84 60 6 6 10-12m-16 34 6 6 10-12" />
          <circle className={s.paper} cx="288" cy="74" r="38" />
          <path strokeWidth="3" d="M288 48v26l18 12" />
        </>
      ) : (
        <>
          <rect className={s.paper} x="68" y="18" width="178" height="106" rx="8" />
          <path opacity=".35" d="M92 42h124m-94 28h94m-94 28h68" />
          <circle cx="98" cy="70" r="7" />
          <circle cx="98" cy="98" r="7" className={s.point} />
          <path strokeWidth="3" d="M288 38c0-20 30-20 30-1 0 13-15 14-15 26m0 19v1" />
        </>
      )}
    </svg>
  </div>
);
