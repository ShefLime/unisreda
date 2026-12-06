import { Tooltip } from './tooltip';
import { Icon } from './icon';
import s from './styles.module.css';

export const LanguageFlag = ({ code, label }: { code: string; label: string }) => (
  <Tooltip label={label}>
    <span className={s.languageFlag} role="img" aria-label={label} tabIndex={0}>
      {['RU', 'EN', 'FR'].includes(code) ? (
        <svg viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">
          {code === 'RU' ? (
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
      )}
    </span>
  </Tooltip>
);
