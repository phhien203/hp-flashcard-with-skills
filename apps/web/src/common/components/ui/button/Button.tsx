import type * as React from 'react'

import { cn } from '@/common/lib/cn'

interface ButtonProps extends React.ComponentProps<'button'> {
  hierarchy?: keyof typeof hierarchyClasses
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

const hierarchyClasses = {
  primary:
    'bg-primary px-5 shadow-hard-sm ui-hover:enabled:not-focus-visible:shadow-hard-lg focus-visible:shadow-focus-raise',
  secondary:
    'bg-surface px-5 shadow-hard-sm ui-hover:enabled:not-focus-visible:shadow-hard-lg focus-visible:shadow-focus-raise',
  border: 'bg-surface px-4 ui-hover:enabled:bg-background',
}

/** A pill-shaped action with optional decorative icons. */
export const Button = ({
  hierarchy = 'primary',
  leadingIcon,
  trailingIcon,
  className,
  children,
  ...rest
}: ButtonProps) => (
  <button
    type="button"
    className={cn(
      'focus-outline text-preset-4-medium border-border text-foreground inline-flex items-center justify-center gap-2 rounded-full border py-3 disabled:opacity-50 disabled:shadow-none',
      hierarchyClasses[hierarchy],
      className,
    )}
    {...rest}
  >
    {leadingIcon != null && <span aria-hidden="true">{leadingIcon}</span>}
    {children}
    {trailingIcon != null && <span aria-hidden="true">{trailingIcon}</span>}
  </button>
)
