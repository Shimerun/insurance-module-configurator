import { describe, expect, it } from 'vitest';
import { renderHook, act } from '@testing-library/react-hooks';
import { useCart } from './useCart';

describe('useCart hook', () => {
  it('adds an item to the cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({
        id: 'item-1',
        moduleId: 'bike',
        name: 'Bike',
        coverage: 1000,
        minCoverage: 100,
        maxCoverage: 5000,
        risk: 0.3,
        quantity: 1,
        price: 300
      });
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.total).toBe(300);
  });

  it('removes an item by id', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({
        id: 'item-1',
        moduleId: 'bike',
        name: 'Bike',
        coverage: 1000,
        minCoverage: 100,
        maxCoverage: 5000,
        risk: 0.3,
        quantity: 1,
        price: 300
      });
      result.current.addItem({
        id: 'item-2',
        moduleId: 'jewelry',
        name: 'Jewelry',
        coverage: 500,
        minCoverage: 50,
        maxCoverage: 1500,
        risk: 0.05,
        quantity: 1,
        price: 25
      });
    });

    act(() => {
      result.current.removeItem('item-1');
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe('item-2');
    expect(result.current.total).toBe(25);
  });

  it('clears the cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({
        id: 'item-1',
        moduleId: 'bike',
        name: 'Bike',
        coverage: 1000,
        minCoverage: 100,
        maxCoverage: 5000,
        risk: 0.3,
        quantity: 1,
        price: 300
      });
    });

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.total).toBe(0);
  });

  it('allows duplicate items with same moduleId', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({
        id: 'item-1',
        moduleId: 'bike',
        name: 'Bike',
        coverage: 1000,
        minCoverage: 100,
        maxCoverage: 5000,
        risk: 0.3,
        quantity: 1,
        price: 300
      });
      result.current.addItem({
        id: 'item-2',
        moduleId: 'bike',
        name: 'Bike',
        coverage: 2000,
        minCoverage: 100,
        maxCoverage: 5000,
        risk: 0.3,
        quantity: 1,
        price: 600
      });
    });

    expect(result.current.items).toHaveLength(2);
    expect(result.current.total).toBe(900);
  });
});
