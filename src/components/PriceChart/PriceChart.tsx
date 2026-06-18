import type { FC } from 'react';
import type { InsuranceModule } from '../../types';
import { calculatePrice, formatCurrency } from '../../utils/pricing';
import styles from './PriceChart.module.css';

interface PriceChartProps {
  module: InsuranceModule;
  coverage: number;
}

export const PriceChart: FC<PriceChartProps> = ({ module, coverage }) => {
  const width = 320;
  const height = 60;
  const min = module.minCoverage;
  const max = module.maxCoverage;
  const minPrice = calculatePrice(min, module.risk);
  const maxPrice = calculatePrice(max, module.risk);
  const currentPrice = calculatePrice(coverage, module.risk);
  const normalized = max > min ? (coverage - min) / (max - min) : 0;
  const leftPadding = 32;
  const rightPadding = 16;
  const axisX = 16;
  const markerX = leftPadding + normalized * (width - leftPadding - rightPadding);

  const linePoints = [
    [leftPadding, height - 8],
    [width - rightPadding, 8]
  ]
    .map(point => point.join(','))
    .join(' ');

  return (
    <div className={styles.chartContainer}>
      <svg viewBox={`0 0 ${width} ${height}`} className={styles.chartSvg} role="img" aria-label="Price chart">
        <rect x="0" y="0" width="100%" height="100%" className={styles.chartBackground} />
        <line x1={axisX} y1="8" x2={axisX} y2="52" className={styles.axisLine} />
        <line x1={axisX} y1="8" x2="20" y2="8" className={styles.tickLine} />
        <line x1={axisX} y1="52" x2="20" y2="52" className={styles.tickLine} />
        <text x="4" y="12" className={styles.chartLabel}>
          {formatCurrency(maxPrice)}
        </text>
        <text x="4" y="56" className={styles.chartLabel}>
          {formatCurrency(minPrice)}
        </text>
        <polyline points={linePoints} className={styles.chartLine} fill="none" />
        <line x1={markerX} y1="8" x2={markerX} y2="52" className={styles.markerLine} />
        <text x={markerX} y="44" className={styles.currentPriceLabel} textAnchor="middle">
          {formatCurrency(currentPrice)}
        </text>
      </svg>
    </div>
  );
};
