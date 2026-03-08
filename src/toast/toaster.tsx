'use client';

import * as React from 'react';
import { subscribe, dismissToast } from './state';
import type { ToastProps, ToasterProps } from '../types';

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}

// ── Single Toast ──────────────────────────────────────────────
function Toast({ toast }: { toast: ToastProps }) {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    if (!toast.duration || toast.type === 'loading') return;
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => dismissToast(toast.id), 300); // wait for exit animation
    }, toast.duration);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, toast.type]);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(() => {
      dismissToast(toast.id);
      toast.onDismiss?.(toast.id);
    }, 300);
  };

  return (
    <li
      data-type={toast.type}
      data-visible={visible}
      className={cn('lumyn-toast', toast.className)}
      style={toast.style}
      role={toast.type === 'error' ? 'alert' : 'status'}
      aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
    >
      <div className="lumyn-toast-icon" aria-hidden="true">
        {toast.type === 'success' && <SuccessIcon />}
        {toast.type === 'error'   && <ErrorIcon />}
        {toast.type === 'warning' && <WarningIcon />}
        {toast.type === 'info'    && <InfoIcon />}
        {toast.type === 'loading' && <LoadingIcon />}
      </div>

      <div className="lumyn-toast-content">
        {toast.title && (
          <p className="lumyn-toast-title">{toast.title}</p>
        )}
        {toast.description && (
          <p className="lumyn-toast-description">{toast.description}</p>
        )}
      </div>

      {toast.action && (
        <button
          className="lumyn-toast-action"
          onClick={toast.action.onClick}
        >
          {toast.action.label}
        </button>
      )}

      {toast.dismissible && (
        <button
          className="lumyn-toast-close"
          onClick={handleDismiss}
          aria-label="Dismiss notification"
        >
          <CloseIcon />
        </button>
      )}
    </li>
  );
}

// ── Toaster (the container) ───────────────────────────────────
export function Toaster({
  position = 'bottom-right',
  visibleToasts = 3,
  className,
  style,
}: ToasterProps) {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  React.useEffect(() => subscribe(setToasts), []);

  const visible = toasts.slice(0, visibleToasts);

  return (
    <ol
      className={cn('lumyn-toaster', className)}
      data-position={position}
      style={style}
      aria-label="Notifications"
    >
      {visible.map((t) => (
        <Toast key={t.id} toast={t} />
      ))}
    </ol>
  );
}

// ── Icons ─────────────────────────────────────────────────────
const SuccessIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
  </svg>
);
const ErrorIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
  </svg>
);
const WarningIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
  </svg>
);
const InfoIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd"/>
  </svg>
);
const LoadingIcon = () => (
  <svg className="lumyn-spin" viewBox="0 0 24 24" fill="none" width="16" height="16">
    <circle className="lumyn-spinner-track" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
    <path className="lumyn-spinner-fill" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
    <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"/>
  </svg>
);