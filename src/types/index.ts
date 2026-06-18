export interface InsuranceModule {
  id: string;
  name: string;
  minCoverage: number;
  maxCoverage: number;
  risk: number;
}

export interface CartItem {
  id: string;
  moduleId: string;
  name: string;
  coverage: number;
  minCoverage: number;
  maxCoverage: number;
  risk: number;
  quantity: number;
  price: number;
}
