import s from './styles.module.css';
export const PublicationCover = ({
  label,
  mark,
  motif = 'orbit',
  image,
  compact = false,
}: {
  label: string;
  mark: string;
  motif?: 'orbit' | 'grid' | 'waves';
  image?: string | undefined;
  compact?: boolean;
}) => (
  <div
    className={[s.publicationCover, s[`cover-${motif}`], compact ? s.coverCompact : ''].join(' ')}
  >
    {image?.startsWith('data:image/') ? (
      <img className={s.coverImage} src={image} alt={label} />
    ) : (
      <>
        <span className={s.coverLabel}>{label}</span>
        <span className={s.coverMark} aria-hidden="true">
          {mark}
        </span>
        <svg viewBox="0 0 440 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {motif === 'orbit' ? (
            <>
              <circle cx="340" cy="65" r="74" />
              <circle cx="340" cy="65" r="44" />
              <path d="M240 125 405-20M265 135 430-10" />
            </>
          ) : motif === 'grid' ? (
            <>
              <path d="m265-15 130 70-130 70-130-70zM310-15l130 70-130 70-130-70zM355-15l130 70-130 70-130-70z" />
              <circle cx="310" cy="55" r="8" />
            </>
          ) : (
            <>
              <path d="M190 15q65 90 130 0t130 0M190 40q65 90 130 0t130 0M190 65q65 90 130 0t130 0M190 90q65 90 130 0t130 0" />
            </>
          )}
        </svg>
      </>
    )}
  </div>
);
