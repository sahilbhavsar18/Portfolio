import * as React from 'react';
import { cn } from '../../lib/utils';

export type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

const variantClasses: Record<ButtonVariant, string> = {
  default:
    'bg-[#171717] text-[#FFFFFF] border border-[#171717] hover:bg-[#2E2E2E] active:scale-[0.99]',
  secondary:
    'bg-[#F5F5F5] text-[#171717] border border-[#E5E5E5] hover:bg-[#EBEBEB]',
  outline:
    'bg-[#FFFFFF] text-[#171717] border border-[#E5E5E5] hover:bg-[#F5F5F5] hover:border-[#D4D4D4]',
  ghost:
    'bg-transparent text-[#171717] border border-transparent hover:bg-[#F5F5F5]',
};

const sizeClasses: Record<ButtonSize, string> = {
  default: 'h-10 px-5 py-2 text-sm',
  sm: 'h-9 px-4 py-1.5 text-xs',
  lg: 'h-11 px-6 py-2.5 text-sm',
  icon: 'h-10 w-10 p-0',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-[8px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
