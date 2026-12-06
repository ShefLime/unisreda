import { Button } from './button';
import { Row } from './layout';

export const FilterSummary = ({
  items,
  clearLabel,
  removeLabel,
  onClear,
}: {
  items: readonly { id: string; label: string; onRemove: () => void }[];
  clearLabel: string;
  removeLabel: string;
  onClear: () => void;
}) =>
  items.length > 0 && (
    <Row>
      {items.map((item) => (
        <Button
          key={item.id}
          tone="secondary"
          size="sm"
          trailingIcon="close"
          ariaLabel={`${removeLabel}: ${item.label}`}
          onClick={item.onRemove}
        >
          {item.label}
        </Button>
      ))}
      <Button tone="quiet" size="sm" onClick={onClear}>
        {clearLabel}
      </Button>
    </Row>
  );
