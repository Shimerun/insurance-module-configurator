import { useEffect, useMemo, useReducer } from 'react';
import type { CartItem } from '../types';

const STORAGE_KEY = 'insurance-cart';

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'EDIT_ITEM'; payload: { id: string; coverage?: number; quantity?: number } }
  | { type: 'CLEAR_CART' };

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(item => item.moduleId === action.payload.moduleId);
      if (existingIndex === -1) {
        return { items: [...state.items, action.payload] };
      }

      return {
        items: state.items.map((item, index) => {
          if (index !== existingIndex) {
            return item;
          }

          if (item.quantity >= 5) {
            return item;
          }

          const nextQuantity = Math.min(item.quantity + 1, 5);
          const price = Math.round(item.coverage * item.risk * nextQuantity);
          return {
            ...item,
            quantity: nextQuantity,
            price
          };
        })
      };
    }

    case 'REMOVE_ITEM':
      return { items: state.items.filter(item => item.id !== action.payload.id) };

    case 'EDIT_ITEM':
      return {
        items: state.items.map(item => {
          if (item.id !== action.payload.id) {
            return item;
          }

          const coverage =
            typeof action.payload.coverage === 'number'
              ? Math.min(Math.max(action.payload.coverage, item.minCoverage), item.maxCoverage)
              : item.coverage;
          const quantity =
            typeof action.payload.quantity === 'number'
              ? Math.min(Math.max(action.payload.quantity, 1), 5)
              : item.quantity;
          return {
            ...item,
            coverage,
            quantity,
            price: Math.round(coverage * item.risk * quantity)
          };
        })
      };

    case 'CLEAR_CART':
      return { items: [] };

    default:
      return state;
  }
};

const loadCart = (): CartState => {
  if (typeof window === 'undefined') {
    return { items: [] };
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { items: [] };
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return { items: [] };
    }

    const normalized = parsed.map((item: any) => {
      const coverage = typeof item.coverage === 'number' ? item.coverage : 0;
      const minCoverage = typeof item.minCoverage === 'number' ? item.minCoverage : 0;
      const maxCoverage = typeof item.maxCoverage === 'number' ? item.maxCoverage : coverage;
      const quantity = typeof item.quantity === 'number' ? Math.min(Math.max(item.quantity, 1), 5) : 1;
      const risk = typeof item.risk === 'number' ? item.risk : 0;
      const clippedCoverage = Math.min(Math.max(coverage, minCoverage), maxCoverage);
      return {
        ...item,
        coverage: clippedCoverage,
        minCoverage,
        maxCoverage,
        quantity,
        price: Math.round(clippedCoverage * risk * quantity)
      } as CartItem;
    });

    return { items: normalized };
  } catch {
    return { items: [] };
  }
};

export const useCart = () => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] }, loadCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // persistence is best effort
    }
  }, [state.items]);

  const addItem = (item: CartItem) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (id: string) => dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  const editItem = (id: string, coverage?: number, quantity?: number) =>
    dispatch({ type: 'EDIT_ITEM', payload: { id, coverage, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const total = useMemo(() => state.items.reduce((sum, item) => sum + item.price, 0), [state.items]);

  return {
    items: state.items,
    addItem,
    removeItem,
    editItem,
    clearCart,
    total
  };
};
