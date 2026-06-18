import { useCallback, useEffect, useRef, useState } from 'react';
import type { InsuranceModule } from './types';
import { insuranceModules } from './constants/modules';
import { useCart } from './hooks/useCart';
import { useUrlSync } from './hooks/useUrlSync';
import { ModuleCard } from './components/ModuleCard/ModuleCard';
import { Cart } from './components/Cart/Cart';
import { Toast } from './components/Toast/Toast';
import styles from './App.module.css';

const THEME_STORAGE_KEY = 'insurance-theme';

type ThemeMode = 'light' | 'dark';
type ToastVariant = 'success' | 'error';
type ToastState = { message: string; variant: ToastVariant };

export default function App() {
  const { items, addItem, removeItem, editItem, clearCart, total } = useCart();
  const { coverageMap, updateCoverage, copyUrl } = useUrlSync(insuranceModules);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');

  const showToast = useCallback((message: string, variant: ToastVariant = 'success') => {
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }

    setToast({ message, variant });
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
      toastTimer.current = null;
    }, 2800);
  }, []);

  const handleCopy = useCallback(async () => {
    setIsCopying(true);
    const success = await copyUrl();
    setIsCopying(false);
    showToast(
      success ? 'Configuration link copied to clipboard' : 'Unable to copy configuration link',
      success ? 'success' : 'error'
    );
  }, [copyUrl, showToast]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        void handleCopy();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [handleCopy]);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === 'dark' || storedTheme === 'light') {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(current => (current === 'light' ? 'dark' : 'light'));
  }, []);

  const handleAdd = useCallback(
    (module: InsuranceModule) => (coverage: number, price: number) => {
      const itemId = `${module.id}-${Date.now()}-${coverage}`;

      addItem({
        id: itemId,
        moduleId: module.id,
        name: module.name,
        coverage,
        minCoverage: module.minCoverage,
        maxCoverage: module.maxCoverage,
        risk: module.risk,
        quantity: 1,
        price
      });
      showToast(`${module.name} added to cart`);
    },
    [addItem, showToast]
  );

  return (
    <div className={styles.appShell}>
      <main className={styles.content}>
        <section className={styles.hero}>
          <div className={styles.headerRow}>
            <div>
              <h1 className={styles.heroTitle}>Insurance Module Configurator</h1>
              <p className={styles.heroDescription}>
                Build custom insurance coverage bundles and calculate live pricing as you configure each module.
              </p>
            </div>
            <div className={styles.toolbar}>
            <button className={styles.shareButton} type="button" onClick={handleCopy} aria-label="Copy Config Link (Ctrl+K)" title="Copies a shareable link with your current configuration.">
              {isCopying ? 'Copying...' : 'Copy Config Link'}
            </button>
            <button className={styles.themeToggle} type="button" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? '☀' : '🌙'}
            </button>
          </div>
          </div>
        </section>

        <section className={styles.moduleGrid}>
          {insuranceModules.map(module => (
            <ModuleCard
              key={module.id}
              module={module}
              initialCoverage={coverageMap[module.id]}
              onCoverageChange={value => updateCoverage(module.id, value)}
              onAdd={handleAdd(module)}
            />
          ))}
        </section>
      </main>

      <Cart items={items} totalPrice={total} onRemove={removeItem} onEdit={editItem} onClear={clearCart} />
      <Toast visible={Boolean(toast)} message={toast?.message ?? ''} variant={toast?.variant ?? 'success'} />
    </div>
  );
}
