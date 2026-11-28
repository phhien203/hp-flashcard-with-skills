import { expect, fn } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { previewHover } from '../../../../../.storybook/previewHover'
import {
  AngleLeftIcon,
  AngleRightIcon,
  CirclePlusIcon,
  UndoAltIcon,
} from '../icons'
import { Button } from './Button'

const meta = preview.meta({
  component: Button,
  args: { children: 'Save card' },
  parameters: figmaDesign('350-2604'),
  tags: ['ai-generated', 'autodocs'],
})

export const Primary = meta.story({
  args: { onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const CssCheck = meta.story({
  play: async ({ canvas }) => {
    await expect(
      getComputedStyle(canvas.getByRole('button')).backgroundColor,
    ).toBe('rgb(248, 203, 70)')
  },
})

export const PrimaryHover = meta.story({
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button')
    previewHover(button)
    await expect(getComputedStyle(button).boxShadow).toContain('4px 4px')
  },
})

export const PrimaryFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    const button = canvas.getByRole('button')
    await expect(button).toHaveFocus()
    await expect(getComputedStyle(button).outlineColor).toBe(
      'rgb(80, 114, 199)',
    )
  },
})

export const PrimaryDisabled = meta.story({
  args: { disabled: true, onClick: fn() },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

export const Secondary = meta.story({ args: { hierarchy: 'secondary' } })
export const SecondaryHover = meta.story({
  args: { hierarchy: 'secondary' },
  play: PrimaryHover.input.play,
})
export const SecondaryFocus = meta.story({
  args: { hierarchy: 'secondary' },
  play: PrimaryFocus.input.play,
})
export const SecondaryDisabled = meta.story({
  args: { hierarchy: 'secondary', disabled: true },
})

export const Border = meta.story({ args: { hierarchy: 'border' } })
export const BorderHover = meta.story({
  args: { hierarchy: 'border' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button')
    previewHover(button)
    await expect(getComputedStyle(button).backgroundColor).toBe(
      'rgb(247, 243, 240)',
    )
  },
})
export const BorderFocus = meta.story({
  args: { hierarchy: 'border' },
  play: PrimaryFocus.input.play,
})
export const BorderDisabled = meta.story({
  args: { hierarchy: 'border', disabled: true },
})

export const LeadingIcon = meta.story({
  args: { children: 'I Know This', leadingIcon: <CirclePlusIcon /> },
})
export const Undo = meta.story({
  args: {
    children: 'Undo',
    hierarchy: 'secondary',
    leadingIcon: <UndoAltIcon />,
  },
})
export const BothIcons = meta.story({
  args: {
    children: 'Navigate',
    hierarchy: 'border',
    leadingIcon: <AngleLeftIcon />,
    trailingIcon: <AngleRightIcon />,
  },
})
