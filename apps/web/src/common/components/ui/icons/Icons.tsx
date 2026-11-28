import type * as React from 'react'

import { cn } from '@/common/lib/cn'
import { iconPaths } from './iconPaths'

type IconProps = React.ComponentProps<'svg'>

interface VectorIconProps extends IconProps {
  vector: keyof typeof iconPaths
}

const VectorIcon = ({
  vector,
  className,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...rest
}: VectorIconProps) => (
  <svg
    viewBox={iconPaths[vector].viewBox}
    fill="currentColor"
    className={cn('size-4 shrink-0', className)}
    aria-hidden={label || labelledBy ? undefined : true}
    aria-label={label}
    aria-labelledby={labelledBy}
    role={label || labelledBy ? 'img' : undefined}
    focusable="false"
    {...rest}
  >
    <path d={iconPaths[vector].path} />
  </svg>
)

export const DotsIcon = (props: IconProps) => (
  <VectorIcon vector="dots" {...props} />
)
export const TrashIcon = (props: IconProps) => (
  <VectorIcon vector="trash" {...props} />
)
export const EditIcon = (props: IconProps) => (
  <VectorIcon vector="edit" {...props} />
)
export const BrainSolidIcon = (props: IconProps) => (
  <VectorIcon vector="brainSolid" {...props} />
)
export const AngleDownIcon = (props: IconProps) => (
  <VectorIcon vector="angleDown" {...props} />
)
export const AngleLeftIcon = (props: IconProps) => (
  <VectorIcon vector="angleLeft" {...props} />
)
export const AngleRightIcon = (props: IconProps) => (
  <VectorIcon vector="angleRight" {...props} />
)
export const ShuffleIcon = (props: IconProps) => (
  <VectorIcon vector="shuffle" {...props} />
)
export const CheckIcon = (props: IconProps) => (
  <VectorIcon vector="check" {...props} />
)
export const XIcon = (props: IconProps) => <VectorIcon vector="x" {...props} />
export const CirclePlusIcon = (props: IconProps) => (
  <VectorIcon vector="circlePlus" {...props} />
)
export const ErrorIcon = (props: IconProps) => (
  <VectorIcon vector="error" {...props} />
)
export const CheckCircleIcon = (props: IconProps) => (
  <VectorIcon vector="checkCircle" {...props} />
)
export const UndoAltIcon = (props: IconProps) => (
  <VectorIcon vector="undoAlt" {...props} />
)

export const LayersIcon = ({ className, ...rest }: IconProps) => (
  <VectorIcon vector="layers" className={cn('size-6', className)} {...rest} />
)
export const BrainIcon = ({ className, ...rest }: IconProps) => (
  <VectorIcon
    vector="brain"
    className={cn('h-6 w-[25.46px]', className)}
    {...rest}
  />
)
export const BookIcon = ({ className, ...rest }: IconProps) => (
  <VectorIcon
    vector="book"
    className={cn('h-6 w-[30px]', className)}
    {...rest}
  />
)
export const BoxIcon = ({ className, ...rest }: IconProps) => (
  <VectorIcon
    vector="box"
    className={cn('h-[18px] w-[27px]', className)}
    {...rest}
  />
)
