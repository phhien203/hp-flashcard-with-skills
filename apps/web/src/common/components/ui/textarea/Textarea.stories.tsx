import { expect } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { previewHover } from '../../../../../.storybook/previewHover'
import { Textarea } from './Textarea'

const meta = preview.meta({
  component: Textarea,
  decorators: [
    (Story) => (
      <div className="w-full max-w-100">
        <Story />
      </div>
    ),
  ],
  args: { label: 'Definition', placeholder: 'Write a short explanation' },
  parameters: figmaDesign('393-803'),
  tags: ['ai-generated', 'autodocs'],
})

export const Default = meta.story({})
export const Hover = meta.story({
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Definition' })
    previewHover(field)
    await expect(getComputedStyle(field).boxShadow).toContain('2px 2px')
  },
})
export const Focus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Definition' })
    await userEvent.tab()
    await expect(field).toHaveFocus()
    await expect(getComputedStyle(field).borderColor).toBe('rgb(80, 114, 199)')
  },
})
export const ErrorState = meta.story({
  name: 'Error',
  args: { error: 'Enter a definition to continue.' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Definition' })
    await expect(field).toHaveAccessibleDescription(
      'Enter a definition to continue.',
    )
    await expect(field).toBeInvalid()
    await expect(getComputedStyle(field).borderColor).toBe('rgb(225, 25, 102)')
  },
})
