import type { FC } from 'react';
import styles from './CoverageSlider.module.css';

interface CoverageSliderProps {
  value: number;
  min: number;
  max: number;
  hasError?: boolean;
  onChange: (value: number) => void;
}

export const CoverageSlider: FC<CoverageSliderProps> = ({ value, min, max, hasError = false, onChange }) => {
  return (
    <div className={styles.coverageSlider}>
      <input
        className={`${styles.rangeInput} ${hasError ? styles.error : ''}`}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
        aria-label="Coverage amount"
      />
      <div className={styles.bounds}>
        <span>{min.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  );
};
