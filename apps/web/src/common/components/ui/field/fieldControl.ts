import * as React from 'react'

export const fieldControlClassName =
  'focus-outline text-preset-4-regular w-full rounded-6 border border-border bg-surface p-4 text-foreground placeholder:text-muted-foreground ui-hover:enabled:not-focus:not-aria-invalid:shadow-hard-sm focus:border-focus focus:shadow-focus-field aria-invalid:border-danger aria-invalid:shadow-danger-field disabled:opacity-50'

export const useFieldControl = (
  id: string | undefined,
  error: string | undefined,
  describedBy: string | undefined,
) => {
  const generatedId = React.useId()
  const errorId = `${generatedId}-error`

  return {
    id: id ?? generatedId,
    errorId,
    describedBy: error
      ? [describedBy, errorId].filter(Boolean).join(' ')
      : describedBy,
  }
}
