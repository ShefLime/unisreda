import s from './styles.module.css';

export const AmbientBackground = ({ paused }: { paused: boolean }) => (
  <div className={s.ambient} data-paused={paused} aria-hidden="true">
    <div className={s.ambientGrid} />
    <div className={s.aura} />
    <div className={s.auraSecondary} />
    <svg
      className={s.constellation}
      viewBox="0 0 1440 1000"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient
          id="home-orbit-light"
          x1="0"
          y1="0"
          x2="1440"
          y2="1000"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.4" stopColor="currentColor" stopOpacity="0.7" />
          <stop offset="0.75" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <path id="home-learning-path" d="M-80 800C210 940 290 300 720 500S1240 70 1520 220" />
      </defs>
      <g className={s.orbit} stroke="url(#home-orbit-light)">
        <ellipse cx="720" cy="500" rx="680" ry="330" transform="rotate(-24 720 500)" />
        <ellipse cx="720" cy="500" rx="630" ry="280" transform="rotate(-24 720 500)" />
        <circle cx="160" cy="656" r="5" fill="currentColor" stroke="none" />
        <circle cx="1280" cy="344" r="8" fill="currentColor" stroke="none" />
      </g>
      <g className={s.orbitReverse} stroke="url(#home-orbit-light)">
        <ellipse cx="720" cy="500" rx="570" ry="430" transform="rotate(32 720 500)" />
        <circle cx="256" cy="202" r="6" fill="currentColor" stroke="none" />
        <circle cx="1184" cy="798" r="4" fill="currentColor" stroke="none" />
      </g>
      <use href="#home-learning-path" stroke="url(#home-orbit-light)" />
      <use
        className={s.lightTrail}
        href="#home-learning-path"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="60 1700"
      />
    </svg>
    <div className={s.contentWash} />
  </div>
);
