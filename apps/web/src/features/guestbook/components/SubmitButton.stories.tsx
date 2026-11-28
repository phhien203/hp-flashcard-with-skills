import { expect } from 'storybook/test'

import preview from '../../../../.storybook/preview'
import { SubmitButton } from './SubmitButton'

const meta = preview.meta({
  component: SubmitButton,
  tags: ['ai-generated'],
})

export const ReadyToSign = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Sign' })).toHaveAttribute(
      'type',
      'submit',
    )
  },
})
