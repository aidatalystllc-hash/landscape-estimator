'use client';

import { useState, useCallback, useEffect } from 'react';
import { twMerge } from 'tailwind-merge';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

const typeClasses: Record<ToastType, string> = {
  success: 'bg-green-600 text-white',
  error: 'bg-red-600 text-white',
  info: 'bg-blue-600 text-white',
  warning: 'bg-yellow-500 text-white',
};

const typeIcons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

let toastListeners: Array<(toast: ToastItem) => void> = [];

export function showToast(message: string, type: ToastType = 'info') {
  const id = Date.now().toString(36);
  toastListeners.forEach((l) => l({ id, message, type }));
}

function SingleToast({ item, onRemove }: { item: ToastItem; onRemove: (id: string) => void }) {
  useEffect(() => {
    const t = setTimeout(() => onRemove(item.id), 3500);
    return () => clearTimeout(t);
  }, [item.id, onRemove]);

  return (
    <div
      className={twMerge(
        'flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-sm font-medium max-w-xs',
        typeClasses[item.type]
      )}
    >
      <span className="text-base">{typeIcons[item.type]}</span>
      <span>{item.message}</span>
      <button onClick={() => onRemove(item.id)} className="ml-2 opacity-75 hover:opacity-100">
        ✕
      </button>
    </div>
  );
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((toast: ToastItem) => {
    setToasts((prev) => [...prev, toast]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    toastListeners.push(addToast);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== addToast);
    };
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <SingleToast key={t.id} item={t} onRemove={removeToast} />
      ))}
    </div>
  );
}
