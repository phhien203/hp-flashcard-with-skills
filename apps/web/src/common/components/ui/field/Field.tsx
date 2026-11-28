import type * as React from 'react'

import { ErrorIcon } from '../icons'

interface FieldProps {
  id: string
  label: React.ReactNode
  error?: string | undefined
  errorId: string
  children: React.ReactNode
}

export const Field = ({ id, label, error, errorId, children }: FieldProps) => (
  <div className="grid gap-2">
    <label htmlFor={id} className="text-preset-4-medium">
      {label}
    </label>
    {children}
    {error && (
      <p
        id={errorId}
        className="text-preset-5-regular text-danger-foreground flex items-start gap-1.5"
      >
        <ErrorIcon className="text-foreground mt-0.5 h-[15px] w-3.5 shrink-0" />
        {error}
      </p>
    )}
  </div>
)
