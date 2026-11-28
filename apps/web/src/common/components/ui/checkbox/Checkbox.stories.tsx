import { expect, fn } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { previewHover } from '../../../../../.storybook/previewHover'
import { Checkbox } from './Checkbox'

const meta = preview.meta({
  component: Checkbox,
  args: { label: 'Include mastered cards' },
  parameters: figmaDesign('399-851'),
  tags: ['ai-generated', 'autodocs'],
})

export const Unchecked = meta.story({})
export const UncheckedHover = meta.story({
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox')
    previewHover(checkbox)
    await expect(getComputedStyle(checkbox).boxShadow).toContain('1px 1px')
  },
})
export const UncheckedFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    const checkbox = canvas.getByRole('checkbox')
    await expect(checkbox).toHaveFocus()
    await expect(getComputedStyle(checkbox).outlineColor).toBe(
      'rgb(80, 114, 199)',
    )
  },
})
export const Checked = meta.story({ args: { defaultChecked: true } })
export const CheckedHover = meta.story({
  args: { defaultChecked: true },
  play: UncheckedHover.input.play,
})
export const CheckedFocus = meta.story({
  args: { defaultChecked: true },
  play: UncheckedFocus.input.play,
})
export const KeyboardToggle = meta.story({
  args: { onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('checkbox')).toBeChecked()
    await expect(args.onChange).toHaveBeenCalledOnce()
  },
})
