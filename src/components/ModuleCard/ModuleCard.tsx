import { useEffect, useMemo, useRef, useState } from 'react';
import type { FC } from 'react';
import type { InsuranceModule } from '../../types';
import { CoverageSlider } from '../CoverageSlider/CoverageSlider';
import { PriceChart } from '../PriceChart/PriceChart';
import { calculatePrice, formatCurrency } from '../../utils/pricing';
import styles from './ModuleCard.module.css';

interface ModuleCardProps {
  module: InsuranceModule;
  initialCoverage: number;
  onCoverageChange: (value: number) => void;
  onAdd: (coverage: number, price: number) => void;
}

export const ModuleCard: FC<ModuleCardProps> = ({ module, initialCoverage, onCoverageChange, onAdd }) => {
  const [coverage, setCoverage] = useState<number>(initialCoverage);
  const [showCoverageError, setShowCoverageError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [buttonLabel, setButtonLabel] = useState('Add to Cart');
  const [flashSuccess, setFlashSuccess] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    setCoverage(initialCoverage);
  }, [initialCoverage]);

  useEffect(() => {
    return () => {
      timers.current.forEach(timer => window.clearTimeout(timer));
    };
  }, []);

  const price = useMemo(() => calculatePrice(coverage, module.risk), [coverage, module.risk]);
  const formattedCoverage = useMemo(() => formatCurrency(coverage), [coverage]);
  const hasZeroCoverageError = module.minCoverage === 0 && coverage === 0;

  const handleCoverageChange = (value: number) => {
    if (showCoverageError && value > 0) {
      setShowCoverageError(false);
    }
    setCoverage(value);
    onCoverageChange(value);
  };

  const triggerButtonAnimation = () => {
    setIsAdding(true);
    setButtonLabel('✓ Added!');
    setFlashSuccess(true);

    const flashTimer = window.setTimeout(() => setFlashSuccess(false), 300);
    const resetTimer = window.setTimeout(() => {
      setButtonLabel('Add to Cart');
      setIsAdding(false);
    }, 1500);

    timers.current.push(flashTimer, resetTimer);
  };

  const handleAddClick = () => {
    if (hasZeroCoverageError) {
      setShowCoverageError(true);
      return;
    }

    setShowConfirm(true);
  };

  const confirmAdd = () => {
    setShowConfirm(false);
    onAdd(coverage, price);
    triggerButtonAnimation();
  };

  const cancelConfirm = () => setShowConfirm(false);

  const buttonClassName = [styles.button, isAdding ? styles.buttonActive : '', flashSuccess ? styles.buttonSuccess : '']
    .filter(Boolean)
    .join(' ');

  return (
    <article className={styles.moduleCard}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{module.name}</h2>
          <div className={styles.riskRow}>
            <span>{`Risk: ${Math.round(module.risk * 100)}%`}</span>
            <span className={styles.tooltipWrapper}>
              <span className={styles.tooltipIcon} tabIndex={0} aria-label="Risk info">
                ⓘ
                <span className={styles.tooltipText} role="tooltip">
                  Risk determines your monthly premium. Higher risk = higher price.
                </span>
              </span>
            </span>
          </div>
        </div>
        <span className={styles.badge}>{module.id}</span>
      </div>

      <CoverageSlider
        value={coverage}
        min={module.minCoverage}
        max={module.maxCoverage}
        onChange={handleCoverageChange}
        hasError={hasZeroCoverageError}
      />

      <PriceChart module={module} coverage={coverage} />

      <div className={styles.details}>
        <div>
          <span className={styles.label}>Coverage</span>
          <strong>{formattedCoverage}</strong>
        </div>
        <div>
          <span className={styles.label}>Price</span>
          <strong>{formatCurrency(price)}</strong>
        </div>
      </div>

      <button className={buttonClassName} type="button" onClick={handleAddClick} disabled={isAdding}>
        {buttonLabel}
      </button>

      {showConfirm && (
        <div className={styles.confirmBox} role="alert" aria-live="polite">
          <p>
            Confirm adding <strong>{module.name}</strong> coverage for <strong>{formatCurrency(price)}</strong>?
          </p>
          <div className={styles.confirmActions}>
            <button className={styles.confirmButton} type="button" onClick={confirmAdd}>
              Confirm add
            </button>
            <button className={styles.cancelButton} type="button" onClick={cancelConfirm}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {showCoverageError && (
        <p className={styles.errorMessage}>Please select a coverage amount greater than 0</p>
      )}
    </article>
  );
};
