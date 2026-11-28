import type * as React from 'react'

import { cn } from '@/common/lib/cn'
import { CheckIcon } from '../icons'

interface CheckboxProps extends Omit<React.ComponentProps<'input'>, 'type'> {
  label?: React.ReactNode
}

/** A native checkbox whose label, when provided, is also clickable. */
export const Checkbox = ({ label, className, ...rest }: CheckboxProps) => (
  <label className="text-preset-4-regular inline-flex items-center gap-2">
    <span className="relative inline-flex">
      <input
        type="checkbox"
        className={cn(
          'focus-outline peer rounded-4 border-border bg-surface checked:bg-primary ui-hover:enabled:shadow-hard-xs size-4 appearance-none border disabled:opacity-50 forced-colors:appearance-auto',
          className,
        )}
        {...rest}
      />
      <CheckIcon className="pointer-events-none absolute inset-0 m-auto hidden size-2.5 peer-checked:block peer-disabled:opacity-50 forced-colors:hidden" />
    </span>
    {label}
  </label>
)
