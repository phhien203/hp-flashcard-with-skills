'use client'

import type * as React from 'react'

import { cn } from '@/common/lib/cn'
import { Field } from '../field/Field'
import { fieldControlClassName, useFieldControl } from '../field/fieldControl'

interface TextareaProps extends React.ComponentProps<'textarea'> {
  label: React.ReactNode
  error?: string
}

/** A native multi-line field with an associated label and error. */
export const Textarea = ({
  id,
  label,
  error,
  className,
  ...nativeProps
}: TextareaProps) => {
  const {
    rows = 3,
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    ...rest
  } = nativeProps
  const field = useFieldControl(id, error, describedBy)

  return (
    <Field id={field.id} label={label} error={error} errorId={field.errorId}>
      <textarea
        id={field.id}
        rows={rows}
        className={cn(fieldControlClassName, 'resize-y', className)}
        aria-invalid={error ? true : invalid}
        aria-describedby={field.describedBy}
        {...rest}
      />
    </Field>
  )
}
