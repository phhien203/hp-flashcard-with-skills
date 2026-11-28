'use client'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import type * as React from 'react'

import { cn } from '@/common/lib/cn'
import { CheckIcon } from '../icons'

interface DropdownItemProps extends React.ComponentProps<
  typeof DropdownMenu.Item
> {
  icon?: React.ReactNode
}

interface DropdownCheckboxItemProps extends React.ComponentProps<
  typeof DropdownMenu.CheckboxItem
> {
  icon?: React.ReactNode
}

const itemClassName =
  'focus-outline text-preset-5-medium flex min-w-35 items-center gap-2 bg-surface px-4 py-2 text-foreground focus-visible:-outline-offset-2 ui-hover:bg-background data-disabled:opacity-50'

/** A menu action for use inside DropdownContent. */
export const DropdownItem = ({
  className,
  icon,
  children,
  ...rest
}: DropdownItemProps) => (
  <DropdownMenu.Item className={cn(itemClassName, className)} {...rest}>
    {icon != null && <span aria-hidden="true">{icon}</span>}
    {children}
  </DropdownMenu.Item>
)

/** A selectable menu item with a visual check indicator. */
export const DropdownCheckboxItem = ({
  className,
  icon,
  children,
  ...rest
}: DropdownCheckboxItemProps) => (
  <DropdownMenu.CheckboxItem className={cn(itemClassName, className)} {...rest}>
    {icon != null && <span aria-hidden="true">{icon}</span>}
    <span
      aria-hidden="true"
      className="rounded-4 border-border bg-surface has-data-[state=checked]:bg-primary flex size-4 shrink-0 items-center justify-center border"
    >
      <DropdownMenu.ItemIndicator>
        <CheckIcon className="size-2.5" />
      </DropdownMenu.ItemIndicator>
    </span>
    {children}
  </DropdownMenu.CheckboxItem>
)
