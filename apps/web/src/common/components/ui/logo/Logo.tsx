import type * as React from 'react'

import { cn } from '@/common/lib/cn'

type LogoProps = React.ComponentProps<'span'>
type LogoMarkProps = React.ComponentProps<'span'>

/** The standalone flashcard mark. Decorative unless given an accessible name. */
export const LogoMark = ({
  className,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: LogoMarkProps) => (
  <span
    className={cn(
      'border-border bg-primary inline-grid size-10 shrink-0 place-items-center rounded-full border border-r-2 border-b-2',
      className,
    )}
    aria-hidden={label || labelledBy ? undefined : true}
    aria-label={label}
    aria-labelledby={labelledBy}
    role={label || labelledBy ? 'img' : undefined}
    {...rest}
  >
    <span className="bg-logo-cards h-5 w-[20.77px] bg-contain bg-center bg-no-repeat" />
  </span>
)

/** The full flashcard mark and wordmark. */
export const Logo = ({ className, ...rest }: LogoProps) => (
  <span className={cn('inline-flex items-center gap-2.5', className)} {...rest}>
    <LogoMark />
    <span className="bg-logo-wordmark h-[17.76px] w-[106.92px] bg-contain bg-center bg-no-repeat">
      <span className="sr-only">Flashcard</span>
    </span>
  </span>
)
