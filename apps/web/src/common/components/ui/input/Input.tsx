'use client'

import type * as React from 'react'

import { cn } from '@/common/lib/cn'
import { Field } from '../field/Field'
import { fieldControlClassName, useFieldControl } from '../field/fieldControl'

interface InputProps extends React.ComponentProps<'input'> {
  label: React.ReactNode
  error?: string
}

/** A native single-line field with an associated label and error. */
export const Input = ({
  id,
  label,
  error,
  className,
  ...nativeProps
}: InputProps) => {
  const {
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    ...rest
  } = nativeProps
  const field = useFieldControl(id, error, describedBy)

  return (
    <Field id={field.id} label={label} error={error} errorId={field.errorId}>
      <input
        id={field.id}
        className={cn(fieldControlClassName, className)}
        aria-invalid={error ? true : invalid}
        aria-describedby={field.describedBy}
        {...rest}
      />
    </Field>
  )
}
