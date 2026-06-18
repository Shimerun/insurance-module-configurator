import { useCallback, useEffect, useState } from 'react';
import type { InsuranceModule } from '../types';

const URL_KEYS: Record<string, string> = {
  bike: 'bike',
  jewelry: 'jewelry',
  electronics: 'electronics',
  'sports-equipment': 'sports'
};

const buildUrlParams = (map: Record<string, number>, modules: InsuranceModule[]) => {
  const params = new URLSearchParams();
  modules.forEach(module => {
    const key = URL_KEYS[module.id];
    params.set(key, String(map[module.id]));
  });
  return params.toString();
};

export const useUrlSync = (modules: InsuranceModule[]) => {
  const [coverageMap, setCoverageMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};

    modules.forEach(module => {
      initial[module.id] = module.minCoverage;
    });

    if (typeof window === 'undefined') {
      return initial;
    }

    try {
      const params = new URLSearchParams(window.location.search);
      modules.forEach(module => {
        const key = URL_KEYS[module.id];
        if (!key) {
          return;
        }

        const raw = params.get(key);
        if (!raw) {
          return;
        }

        const value = Number(raw);
        if (!Number.isNaN(value) && value >= module.minCoverage && value <= module.maxCoverage) {
          initial[module.id] = value;
        }
      });
    } catch {
      // ignore malformed URL
    }

    return initial;
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const query = buildUrlParams(coverageMap, modules);
    window.history.replaceState(null, '', `${window.location.pathname}?${query}`);
  }, [coverageMap, modules]);

  const updateCoverage = useCallback((moduleId: string, coverage: number) => {
    setCoverageMap(current => ({ ...current, [moduleId]: coverage }));
  }, []);

  const copyUrl = useCallback(async () => {
    if (typeof window === 'undefined') {
      return false;
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    coverageMap,
    updateCoverage,
    copyUrl
  };
};
