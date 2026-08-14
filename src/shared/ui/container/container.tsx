import * as React from 'react'

import { cn } from '@/shared/lib/utils/cn'

type SpacingValue = 'none' | '28'

const paddingLeftMap: Record<SpacingValue, string> = {
  none: 'pl-0',
  '28': 'pl-[28px]',
}

const paddingRightMap: Record<SpacingValue, string> = {
  none: 'pr-0',
  '28': 'pr-[28px]',
}

const paddingXMap: Record<SpacingValue, string> = {
  none: 'px-0',
  '28': 'px-[28px]',
}

type WithPaddingX = {
  paddingX?: SpacingValue
  paddingLeft?: never
  paddingRight?: never
}

type WithIndividualPaddingX = {
  paddingX?: never
  paddingLeft?: SpacingValue
  paddingRight?: SpacingValue
}

export type ContainerProps = React.HTMLAttributes<HTMLDivElement> &
  (WithPaddingX | WithIndividualPaddingX)

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, ...props }, ref) => {
    const { paddingX, paddingLeft, paddingRight, ...rest } =
      props as React.HTMLAttributes<HTMLDivElement> &
        WithPaddingX &
        WithIndividualPaddingX

    const paddingClass = paddingX
      ? paddingXMap[paddingX]
      : cn(
          paddingLeftMap[paddingLeft ?? 'none'],
          paddingRightMap[paddingRight ?? 'none'],
        )

    return (
      <div
        ref={ref}
        className={cn('mx-auto w-full max-w-[1200px]', paddingClass, className)}
        {...rest}
      />
    )
  },
)

Container.displayName = 'Container'
