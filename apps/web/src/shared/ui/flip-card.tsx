import { Icon } from './icon';
import s from './styles.module.css';

export const FlipCard = ({
  front,
  back,
  flipped,
  label,
  sideLabel,
  onFlip,
}: {
  front: string;
  back: string;
  flipped: boolean;
  label: string;
  sideLabel: string;
  onFlip: () => void;
}) => (
  <button className={s.flipCard} type="button" aria-label={label} onClick={onFlip}>
    <span className={s.flipCardSide}>
      {sideLabel}
      <Icon name="rotate" size={20} />
    </span>
    <span key={String(flipped)} className={s.flipCardText} aria-live="polite">
      {flipped ? back : front}
    </span>
    <span className={s.flipCardHint}>{label}</span>
  </button>
);
