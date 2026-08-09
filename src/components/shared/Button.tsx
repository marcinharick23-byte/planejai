import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'ghost';
  icon?: LucideIcon;
}

const baseClasses =
  'flex cursor-pointer items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-80';

const variantClasses = {
  primary: 'bg-primary text-primary-foreground rounded-xl font-semibold',
  secondary: 'bg-secondary-button border border-border rounded-3xl',
  ghost: 'text-foreground rounded-lg',
};

export function Button({ variant, icon: Icon, children, className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={[baseClasses, variantClasses[variant], className].filter(Boolean).join(' ')}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
}
