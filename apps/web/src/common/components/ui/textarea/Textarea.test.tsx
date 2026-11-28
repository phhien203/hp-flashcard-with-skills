import { expect, it } from 'vite-plus/test'

import { render, screen } from '@/test/render'
import { Textarea } from './Textarea'

it('associates the error and preserves native textarea props', () => {
  render(
    <Textarea
      label="Answer"
      name="answer"
      defaultValue="Paris"
      rows={2}
      error="Write a complete sentence."
    />,
  )

  const field = screen.getByRole('textbox', { name: 'Answer' })
  expect(field).toHaveAccessibleDescription('Write a complete sentence.')
  expect(field).toBeInvalid()
  expect(field).toHaveValue('Paris')
  expect(field).toHaveAttribute('rows', '2')
})
