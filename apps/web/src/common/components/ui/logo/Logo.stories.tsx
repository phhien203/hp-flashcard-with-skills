import { expect } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { Logo, LogoMark } from './Logo'

const meta = preview.meta({
  component: Logo,
  parameters: figmaDesign('350-2592'),
  tags: ['ai-generated', 'autodocs'],
})

export const Full = meta.story({})
export const Mark = meta.story({
  parameters: figmaDesign('425-6205'),
  render: () => <LogoMark aria-label="Flashcard" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img')).toHaveAccessibleName('Flashcard')
  },
})
