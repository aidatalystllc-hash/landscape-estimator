import { type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

type BadgeVariant = 'green' | 'blue' | 'yellow' | 'red' | 'gray' | 'orange';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
}

const variantClasses: Record<BadgeVariant, string> = {
  green: 'bg-green-100 text-green-800',
  blue: 'bg-blue-100 text-blue-800',
  yellow: 'bg-yellow-100 text-yellow-800',
  red: 'bg-red-100 text-red-800',
  gray: 'bg-gray-100 text-gray-700',
  orange: 'bg-orange-100 text-orange-800',
};

export function Badge({ variant = 'gray', size = 'sm', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={twMerge(
        'inline-flex items-center font-medium rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    draft: 'gray',
    sent: 'blue',
    accepted: 'green',
    declined: 'red',
    archived: 'orange',
  };
  return <Badge variant={map[status] ?? 'gray'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
}
