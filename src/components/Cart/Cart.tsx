import { useEffect, useState } from 'react';
import type { FC } from 'react';
import type { CartItem as CartItemType } from '../../types';
import { CartItem } from './CartItem';
import { formatCurrency } from '../../utils/pricing';
import styles from './Cart.module.css';

interface CartProps {
  items: CartItemType[];
  totalPrice: number;
  onRemove: (id: string) => void;
  onEdit: (id: string, coverage?: number, quantity?: number) => void;
  onClear: () => void;
}

export const Cart: FC<CartProps> = ({ items, totalPrice, onRemove, onEdit, onClear }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [animateCount, setAnimateCount] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(true);

  useEffect(() => {
    if (items.length === 0) {
      return undefined;
    }

    setAnimateCount(true);
    const timeout = window.setTimeout(() => setAnimateCount(false), 320);
    return () => window.clearTimeout(timeout);
  }, [items.length]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isDrawerOpen]);

  const itemCount = items.length;
  const badgeClassName = `${styles.countBadge} ${animateCount ? styles.bump : ''}`;

  const emptyState = (
    <div className={styles.emptyState}>
      <svg viewBox="0 0 80 80" className={styles.emptyIcon} aria-hidden="true">
        <path d="M18 62c0 3.3 2.7 6 6 6h32c3.3 0 6-2.7 6-6V28H18v34Zm0-38h50V18c0-3.3-2.7-6-6-6H24c-3.3 0-6 2.7-6 6v6Zm8-6h34v4H26v-4Zm4 36h26v4H30v-4Z" />
      </svg>
      <h3>Your cart is empty</h3>
      <p>Add a module to get started</p>
    </div>
  );

  const summarySection = (
    <section className={styles.summarySection}>
      <button className={styles.summaryHeader} type="button" onClick={() => setSummaryOpen(current => !current)}>
        <span>Summary</span>
        <span>{summaryOpen ? '▾' : '▸'}</span>
      </button>
      <div className={`${styles.summaryContent} ${summaryOpen ? styles.open : ''}`}>
        {items.map(item => (
          <div key={item.id} className={styles.summaryItem}>
            <span>{item.name}</span>
            <span>{formatCurrency(item.price)}</span>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <>
      <aside className={styles.cartPanel}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.headerTitle}>Cart</h2>
            <p className={styles.headerMeta}>{`${itemCount} item${itemCount === 1 ? '' : 's'}`}</p>
          </div>
          {itemCount > 0 && (
            <button className={styles.clearButton} type="button" onClick={() => setConfirmClear(true)} aria-label="Clear all items from cart">
              Clear all
            </button>
          )}
        </div>

        {itemCount === 0 ? (
          emptyState
        ) : (
          <>
            {summarySection}
            <div className={styles.list}>
              {items.map(item => (
                <CartItem key={item.id} item={item} onRemove={onRemove} onEdit={onEdit} />
              ))}
            </div>
          </>
        )}

        <div className={styles.footer}>
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Total</span>
            <strong>{formatCurrency(totalPrice)}</strong>
          </div>
        </div>

        {confirmClear && (
          <div className={styles.confirmDialog}>
            <p>Are you sure you want to clear the cart?</p>
            <div className={styles.confirmActions}>
              <button className={styles.confirmButton} type="button" onClick={() => { onClear(); setConfirmClear(false); }}>
                Clear
              </button>
              <button className={styles.cancelButton} type="button" onClick={() => setConfirmClear(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </aside>



      <div
        className={`${styles.drawerBackdrop} ${isDrawerOpen ? styles.open : ''}`}
        onClick={() => setIsDrawerOpen(false)}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            setIsDrawerOpen(false);
          }
        }}
        role="button"
        aria-label="Close cart drawer"
        tabIndex={0}
      />

      <section
        id="cart-drawer"
        className={`${styles.drawer} ${isDrawerOpen ? styles.open : ''}`}
        aria-hidden={!isDrawerOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className={styles.drawerHeader}>
          <div>
            <h2 id="cart-drawer-title" className={styles.drawerTitle}>Cart</h2>
            <p>{`${itemCount} item${itemCount === 1 ? '' : 's'}`}</p>
          </div>
          <button className={styles.closeButton} type="button" onClick={() => setIsDrawerOpen(false)} aria-label="Close cart drawer">
            ✕
          </button>
        </div>

        {itemCount === 0 ? (
          emptyState
        ) : (
          <>
            {summarySection}
            <div className={styles.list}>
              {items.map(item => (
                <CartItem key={item.id} item={item} onRemove={onRemove} onEdit={onEdit} />
              ))}
            </div>
          </>
        )}

        <div className={styles.footer}>
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Total</span>
            <strong>{formatCurrency(totalPrice)}</strong>
          </div>
        </div>
      </section>
    </>
  );
};
