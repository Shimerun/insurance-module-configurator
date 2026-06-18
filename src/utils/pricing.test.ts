import { describe, expect, it } from 'vitest';
import { calculatePrice, formatCurrency } from './pricing';

describe('pricing utilities', () => {
  it('calculates price correctly for nonzero coverage and risk', () => {
    expect(calculatePrice(2000, 0.3)).toBe(600);
  });

  it('returns zero price when coverage is zero', () => {
    expect(calculatePrice(0, 0.3)).toBe(0);
  });

  it('returns zero price when risk is zero', () => {
    expect(calculatePrice(2000, 0)).toBe(0);
  });

  it('formats currency without decimals', () => {
    expect(formatCurrency(1234)).toBe('$1,234');
  });
});
