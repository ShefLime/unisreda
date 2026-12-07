import { Tooltip } from './tooltip';
import { Icon } from './icon';
import s from './styles.module.css';

export const FlagArtwork = ({ code }: { code: string }) =>
  ['RU', 'EN', 'FR', 'CN'].includes(code) ? (
    <svg className={s.flagArtwork} viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">
      {code === 'CN' ? (
        <>
          <path fill="#c62835" d="M0 0h30v20H0z" />
          <path
            fill="#ffdf57"
            d="m6 3 1.1 3.4h3.6L7.8 8.5l1.1 3.4L6 9.8l-2.9 2.1 1.1-3.4-2.9-2.1h3.6z"
          />
          <g fill="#ffdf57">
            {[
              [12, 3],
              [14, 6],
              [14, 10],
              [12, 13],
            ].map(([x, y]) => (
              <path
                key={`${x}-${y}`}
                transform={`translate(${x} ${y})`}
                d="m0-1.2.3.8h.9l-.7.6.3.9L0 .5l-.8.6.3-.9-.7-.6h.9z"
              />
            ))}
          </g>
        </>
      ) : code === 'RU' ? (
        <>
          <path fill="#fff" d="M0 0h30v20H0z" />
          <path fill="#174aab" d="M0 6.667h30v6.667H0z" />
          <path fill="#cb2537" d="M0 13.333h30V20H0z" />
        </>
      ) : code === 'FR' ? (
        <>
          <path fill="#fff" d="M0 0h30v20H0z" />
          <path fill="#173b8e" d="M0 0h10v20H0z" />
          <path fill="#d72c3e" d="M20 0h10v20H20z" />
        </>
      ) : (
        <>
          <path fill="#173b78" d="M0 0h30v20H0z" />
          <path stroke="#fff" strokeWidth="5" d="m0 0 30 20M30 0 0 20" />
          <path stroke="#ce2940" strokeWidth="2" d="m0 0 30 20M30 0 0 20" />
          <path stroke="#fff" strokeWidth="7" d="M15 0v20M0 10h30" />
          <path stroke="#ce2940" strokeWidth="4" d="M15 0v20M0 10h30" />
        </>
      )}
    </svg>
  ) : (
    <Icon name="globe" />
  );
export const LanguageFlag = ({
  code,
  label,
  onClick,
}: {
  code: string;
  label: string;
  onClick?: () => void;
}) => (
  <Tooltip label={label}>
    <button type="button" className={s.languageFlag} aria-label={label} onClick={onClick}>
      <FlagArtwork code={code} />
    </button>
  </Tooltip>
);
