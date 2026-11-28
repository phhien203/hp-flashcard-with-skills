'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import type * as React from 'react'

import { cn } from '@/common/lib/cn'

type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root>
type TabListProps = React.ComponentProps<typeof TabsPrimitive.List>
type TabProps = React.ComponentProps<typeof TabsPrimitive.Trigger>
type TabPanelProps = React.ComponentProps<typeof TabsPrimitive.Content>

/** Controls selection and keyboard navigation for a segmented tab set. */
export const Tabs = (props: TabsProps) => <TabsPrimitive.Root {...props} />

export const TabList = ({ className, ...rest }: TabListProps) => (
  <TabsPrimitive.List
    className={cn(
      'border-border bg-surface shadow-tab inline-flex flex-wrap gap-1 rounded-full border p-1 data-[orientation=vertical]:flex-col',
      className,
    )}
    {...rest}
  />
)

export const Tab = ({ className, ...rest }: TabProps) => (
  <TabsPrimitive.Trigger
    className={cn(
      'focus-outline text-preset-4-semibold text-foreground ui-hover:enabled:border-border focus-visible:border-border data-[state=active]:border-border data-[state=active]:bg-primary inline-flex min-h-11 items-center justify-center rounded-full border border-transparent px-4 py-2.5 disabled:opacity-50',
      className,
    )}
    {...rest}
  />
)

export const TabPanel = ({ className, ...rest }: TabPanelProps) => (
  <TabsPrimitive.Content className={cn('focus-outline', className)} {...rest} />
)
