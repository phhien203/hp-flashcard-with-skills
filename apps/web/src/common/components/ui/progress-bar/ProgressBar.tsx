import type * as React from 'react'

import { cn } from '@/common/lib/cn'

interface ProgressBarProps extends React.ComponentProps<'progress'> {
  value: number
  max?: number
}

/** A determinate progress track. Supply an accessible name via aria-label or aria-labelledby. */
export const ProgressBar = ({
  value,
  max = 5,
  className,
  ...rest
}: ProgressBarProps) => {
  const maximum = Number.isFinite(max) && max > 0 ? max : 5
  const current = Number.isFinite(value)
    ? Math.min(Math.max(0, value), maximum)
    : 0

  return (
    <progress
      className={cn(
        'progress-track block h-2 w-15 overflow-hidden rounded-full',
        className,
      )}
      {...rest}
      max={maximum}
      value={current}
    />
  )
}
