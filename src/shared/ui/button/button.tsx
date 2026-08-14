import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/shared/lib/utils/cn';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center whitespace-nowrap',
    'font-sans font-[600] transition-opacity',
    'hover:opacity-80 active:opacity-60 cursor-pointer',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-[#b9f24c]/50 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50 ',
  ],
  {
    variants: {
      variant: {
        primary: 'border-0 bg-[#b9f24c] text-[#0a0c0e]',
        secondary: 'border border-[#2a2f37] bg-[#14171b] text-[#e7eaed]',
        ghost:
          'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50',
      },
      size: {
        medium: 'h-9 rounded-[10px] px-[17px] text-[15px]',
        large: 'h-12 rounded-[11px] px-[22px] text-sm',
        'icon-sm': 'size-7 rounded-[10px] p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'medium',
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button: React.FC<ButtonProps> = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    { asChild = false, className, size, type = 'button', variant, ...props },
    ref,
  ) => {
    const Component = asChild ? Slot : 'button';

    return (
      <Component
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ size, variant }), className)}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
