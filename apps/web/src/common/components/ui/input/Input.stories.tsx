import { expect } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { previewHover } from '../../../../../.storybook/previewHover'
import { Input } from './Input'

const meta = preview.meta({
  component: Input,
  decorators: [
    (Story) => (
      <div className="w-full max-w-100">
        <Story />
      </div>
    ),
  ],
  args: { label: 'Term', placeholder: 'e.g. Photosynthesis' },
  parameters: figmaDesign('393-789'),
  tags: ['ai-generated', 'autodocs'],
})

export const Default = meta.story({})
export const Hover = meta.story({
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Term' })
    previewHover(field)
    await expect(getComputedStyle(field).boxShadow).toContain('2px 2px')
  },
})
export const Focus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Term' })
    await userEvent.tab()
    await expect(field).toHaveFocus()
    await expect(getComputedStyle(field).borderColor).toBe('rgb(80, 114, 199)')
  },
})
export const ErrorState = meta.story({
  name: 'Error',
  args: { error: 'Enter a term to continue.' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: 'Term' })
    await expect(field).toHaveAccessibleDescription('Enter a term to continue.')
    await expect(field).toBeInvalid()
    await expect(getComputedStyle(field).borderColor).toBe('rgb(225, 25, 102)')
  },
})
