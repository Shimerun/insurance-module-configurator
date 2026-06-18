import type { InsuranceModule } from '../types';

export const insuranceModules: InsuranceModule[] = [
  {
    id: 'bike',
    name: 'Bike',
    minCoverage: 100,
    maxCoverage: 3000,
    risk: 0.3
  },
  {
    id: 'jewelry',
    name: 'Jewelry',
    minCoverage: 500,
    maxCoverage: 10000,
    risk: 0.05
  },
  {
    id: 'electronics',
    name: 'Electronics',
    minCoverage: 500,
    maxCoverage: 6000,
    risk: 0.35
  },
  {
    id: 'sports-equipment',
    name: 'Sports Equipment',
    minCoverage: 0,
    maxCoverage: 20000,
    risk: 0.3
  }
];
