'use client';

import { ReactNode } from 'react';

export type CardLayout = 'feature' | 'panel' | 'stat';

export interface CardActionProps {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  href?: string;
}

export interface CardProps {
  title?: string;
  icon?: ReactNode;
  layout?: CardLayout;
  action?: CardActionProps;
  children?: ReactNode;
  className?: string;
}

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(' ');
}

export function Card({
                       title,
                       icon,
                       layout = 'panel',
                       action,
                       children,
                       className,
                     }: CardProps) {
  const hasHeader = layout !== 'feature' && Boolean(title || icon || action);

  return (
      <div className={cn('rounded-2xl border  border-border bg-popover p-5', className)}>
      {layout === 'feature' && (
        <>
          {icon && <div className="mb-3">{icon}</div>}
          {title && <h3 className="mb-1.5 text-[15px] font-semibold text-white">{title}</h3>}
        </>
      )}

      {hasHeader && (
        <div className="flex items-center justify-between">
          <div className={cn('flex items-center gap-1.5', layout === 'stat' && 'text-gray-400')}>
            {icon}
            {title && (
              <span
                className={
                  layout === 'stat'
                    ? 'text-xs text-gray-400'
                    : 'text-[15px] font-medium text-white'
                }
              >
                {title}
              </span>
            )}
          </div>

          {action && <CardActionButton action={action} />}
        </div>
      )}

      {children}
    </div>
  );
}

function CardActionButton({ action }: { action: CardActionProps }) {
  const classes = 'flex items-center gap-1 text-sm text-lime-400 hover:text-lime-300 transition-colors';
  const content = (
    <>
      {action.label}
      {action.icon}
    </>
  );

  if (action.href) {
    return (
      <a href={action.href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={action.onClick} className={classes}>
      {content}
    </button>
  );
}