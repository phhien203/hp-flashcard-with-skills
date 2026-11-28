import type * as React from 'react'

import { cn } from '@/common/lib/cn'

/** A flashcard surface with the exported Figma grid background. */
export const CardPattern = ({
  className,
  ...rest
}: React.ComponentProps<'div'>) => (
  <div
    className={cn(
      'card-grid bg-surface bg-cover bg-center bg-no-repeat',
      className,
    )}
    {...rest}
  />
)
