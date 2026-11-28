import { expect } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { CardPattern } from './CardPattern'

const meta = preview.meta({
  component: CardPattern,
  parameters: figmaDesign('425-6303'),
  tags: ['ai-generated', 'autodocs'],
})

export const Grid = meta.story({
  args: {
    'aria-label': 'Card background grid',
    role: 'img',
    className: 'aspect-[776/360] w-full max-w-[776px]',
  },
  play: async ({ canvas }) => {
    const grid = canvas.getByRole('img', { name: 'Card background grid' })
    await expect(getComputedStyle(grid).backgroundImage).toContain('card-grid')
  },
})
