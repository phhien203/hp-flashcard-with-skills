import { expect } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { ProgressBar } from './ProgressBar'

const meta = preview.meta({
  component: ProgressBar,
  args: { 'aria-label': 'Reviews completed' },
  parameters: figmaDesign('317-144'),
  tags: ['ai-generated', 'autodocs'],
})

export const StepZero = meta.story({ args: { value: 0 } })
export const StepOne = meta.story({ args: { value: 1 } })
export const StepTwo = meta.story({ args: { value: 2 } })
export const StepThree = meta.story({ args: { value: 3 } })
export const StepFour = meta.story({ args: { value: 4 } })
export const Complete = meta.story({
  args: { value: 10, max: 10 },
  play: async ({ canvas }) => {
    const progress = canvas.getByRole('progressbar', {
      name: 'Reviews completed',
    })
    await expect(progress).toHaveAttribute('max', '10')
    await expect(progress).toHaveAttribute('value', '10')
  },
})
