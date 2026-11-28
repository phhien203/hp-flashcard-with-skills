import type * as React from 'react'

import { cn } from '@/common/lib/cn'
import { iconPaths } from './iconPaths'

type SparkleProps = React.ComponentProps<'svg'>

const Sparkle = ({ className, ...rest }: SparkleProps) => (
  <svg
    className={cn('size-6', className)}
    viewBox={iconPaths.blueSparkle.viewBox}
    fill="currentColor"
    stroke="var(--color-border)"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path
      d={iconPaths.blueSparkle.path}
      fill="var(--color-border)"
      transform="translate(.3 1.125)"
      stroke="none"
    />
    <path d={iconPaths.blueSparkle.path} strokeWidth={0.75} />
  </svg>
)

export const BlueSparkle = ({ className, ...rest }: SparkleProps) => (
  <Sparkle className={cn('text-blue-400', className)} {...rest} />
)

export const YellowSparkle = ({ className, ...rest }: SparkleProps) => (
  <Sparkle
    className={cn('text-primary size-8 -rotate-25', className)}
    {...rest}
  />
)

export const PinkSparkle = ({ className, ...rest }: SparkleProps) => (
  <Sparkle className={cn('text-pink-400', className)} {...rest} />
)
