import * as React from 'react'

import { cn } from '@/shared/lib/utils/cn'

import { BlockLogo } from './block-logo'

export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'icon' | 'icon-text' | 'text'
}

export const Logo = React.forwardRef<HTMLDivElement, LogoProps>(
  ({ className, variant = 'icon-text', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('flex items-center gap-[11px]', className)}
        {...props}
      >
        {(variant === 'icon' || variant === 'icon-text') && <BlockLogo />}
        {(variant === 'icon-text' || variant === 'text') && (
          <span className="font-brand text-white">devduo</span>
        )}
      </div>
    )
  },
)

Logo.displayName = 'Logo'
