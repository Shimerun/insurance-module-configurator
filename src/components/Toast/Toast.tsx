import type { FC } from 'react';
import styles from './Toast.module.css';

interface ToastProps {
  visible: boolean;
  message: string;
  variant: 'success' | 'error';
}

export const Toast: FC<ToastProps> = ({ visible, message, variant }) => {
  return (
    <div className={`${styles.toast} ${visible ? styles.visible : ''} ${styles[variant]}`} role="status" aria-live="polite">
      {message}
    </div>
  );
};
