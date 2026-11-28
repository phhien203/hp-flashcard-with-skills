import { expect, it } from 'vite-plus/test'

import { render, screen } from '@/test/render'
import { Checkbox } from './Checkbox'

it('toggles the native checkbox when its label is clicked', async () => {
  const { user } = render(
    <Checkbox label="Include mastered cards" name="includeMastered" />,
  )

  await user.click(screen.getByText('Include mastered cards'))

  const checkbox = screen.getByRole('checkbox', {
    name: 'Include mastered cards',
  })
  expect(checkbox).toBeChecked()
  expect(checkbox).toHaveAttribute('name', 'includeMastered')
})
