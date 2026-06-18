import { useEffect, useState } from 'react';
import type { FC } from 'react';
import type { CartItem as CartItemType } from '../../types';
import { formatCurrency } from '../../utils/pricing';
import styles from './CartItem.module.css';

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: string) => void;
  onEdit: (id: string, coverage?: number, quantity?: number) => void;
}

export const CartItem: FC<CartItemProps> = ({ item, onRemove, onEdit }) => {
  const [coverageValue, setCoverageValue] = useState<number>(item.coverage);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    setCoverageValue(item.coverage);
  }, [item.coverage]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (coverageValue !== item.coverage) {
        onEdit(item.id, Math.min(Math.max(coverageValue, item.minCoverage), item.maxCoverage));
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [coverageValue, item.coverage, item.id, item.minCoverage, item.maxCoverage, onEdit]);

  const handleDecrease = () => {
    if (item.quantity <= 1) {
      return;
    }
    onEdit(item.id, undefined, item.quantity - 1);
  };

  const handleIncrease = () => {
    if (item.quantity >= 5) {
      return;
    }
    onEdit(item.id, undefined, item.quantity + 1);
  };

  const handleCoverageInput = (value: number) => {
    setCoverageValue(Math.min(Math.max(value, item.minCoverage), item.maxCoverage));
  };

  const handleRemove = () => {
    setIsRemoving(true);
    window.setTimeout(() => onRemove(item.id), 250);
  };

  return (
    <div className={`${styles.cartItem} ${isRemoving ? styles.removing : ''}`}>
      <div className={styles.topRow}>
        <div className={styles.nameBlock}>
          <h3 className={styles.itemTitle}>{item.name}</h3>
          <div className={styles.quantityControls}>
            <button type="button" onClick={handleDecrease} disabled={item.quantity <= 1} aria-label="Decrease quantity">
              -
            </button>
            <span aria-live="polite">{item.quantity}</span>
            <button type="button" onClick={handleIncrease} disabled={item.quantity >= 5} aria-label="Increase quantity">
              +
            </button>
          </div>
        </div>
        <button className={styles.removeButton} type="button" onClick={handleRemove} aria-label={`Remove ${item.name} from cart`}>
          Remove
        </button>
      </div>

      <div className={styles.coverageControl}>
        <label htmlFor={`coverage-${item.id}`}>Coverage</label>
        <input
          id={`coverage-${item.id}`}
          type="number"
          value={coverageValue}
          min={item.minCoverage}
          max={item.maxCoverage}
          onChange={event => handleCoverageInput(Number(event.target.value))}
          aria-describedby={`coverage-${item.id}-hint`}
        />
        <span id={`coverage-${item.id}-hint`} className={styles.srOnly}>
          Enter coverage between {item.minCoverage.toLocaleString()} and {item.maxCoverage.toLocaleString()}.
        </span>
      </div>

      <div className={styles.priceRow}>
        <span>{formatCurrency(item.price)}</span>
      </div>
    </div>
  );
};
