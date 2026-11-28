import * as React from 'react'
import { expect, fn } from 'storybook/test'

import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from '.'
import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { previewHover } from '../../../../../.storybook/previewHover'
import { Button } from '../button'
import { EditIcon } from '../icons'

const meta = preview.meta({
  component: DropdownItem,
  args: { children: 'Edit', icon: <EditIcon /> },
  decorators: [
    (Story) => (
      <Dropdown defaultOpen modal={false}>
        <DropdownTrigger asChild>
          <Button hierarchy="border">Card actions</Button>
        </DropdownTrigger>
        <DropdownContent className="bg-surface" sideOffset={8}>
          <Story />
        </DropdownContent>
      </Dropdown>
    ),
  ],
  parameters: figmaDesign('400-809'),
  tags: ['ai-generated', 'autodocs'],
})

export const Default = meta.story({})
export const Hover = meta.story({
  play: async ({ canvas }) => {
    const edit = canvas.getByRole('menuitem', { name: 'Edit' })
    previewHover(edit)
    await expect(getComputedStyle(edit).backgroundColor).toBe(
      'rgb(247, 243, 240)',
    )
  },
})
export const Focus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard('{ArrowDown}')
    const edit = canvas.getByRole('menuitem', { name: 'Edit' })
    await expect(edit).toHaveFocus()
    await expect(getComputedStyle(edit).outlineColor).toBe('rgb(80, 114, 199)')
  },
})
export const Select = meta.story({
  args: { onSelect: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(args.onSelect).toHaveBeenCalledOnce()
    await expect(canvas.queryByRole('menu')).not.toBeInTheDocument()
  },
})

export const WithCheckbox = meta.story({
  render: () => (
    <DropdownCheckboxItem icon={<EditIcon />}>Edit</DropdownCheckboxItem>
  ),
})

export const CheckboxHover = meta.story({
  render: WithCheckbox.input.render,
  play: async ({ canvas }) => {
    const edit = canvas.getByRole('menuitemcheckbox', { name: 'Edit' })
    previewHover(edit)
    await expect(getComputedStyle(edit).backgroundColor).toBe(
      'rgb(247, 243, 240)',
    )
  },
})

export const CheckboxFocus = meta.story({
  render: WithCheckbox.input.render,
  play: async ({ canvas, userEvent }) => {
    await userEvent.keyboard('{ArrowDown}')
    const edit = canvas.getByRole('menuitemcheckbox', { name: 'Edit' })
    await expect(edit).toHaveFocus()
    await expect(getComputedStyle(edit).outlineColor).toBe('rgb(80, 114, 199)')
    await expect(getComputedStyle(edit).outlineOffset).toBe('-2px')
  },
})

const handleKeepOpen = (event: Event) => event.preventDefault()

const SelectableEditAction = () => {
  const [checked, setChecked] = React.useState(false)

  return (
    <DropdownCheckboxItem
      checked={checked}
      icon={<EditIcon />}
      onCheckedChange={setChecked}
      onSelect={handleKeepOpen}
    >
      Edit
    </DropdownCheckboxItem>
  )
}

export const CheckboxToggle = meta.story({
  render: () => <SelectableEditAction />,
  play: async ({ canvas, userEvent }) => {
    const edit = canvas.getByRole('menuitemcheckbox', { name: 'Edit' })
    await expect(edit).not.toBeChecked()
    await userEvent.keyboard('{ArrowDown} ')
    await expect(edit).toBeChecked()
  },
})
