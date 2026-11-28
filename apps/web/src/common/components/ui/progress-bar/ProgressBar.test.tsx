import { expect, it } from 'vite-plus/test'

import { render, screen } from '@/test/render'
import { ProgressBar } from './ProgressBar'

it('clamps a progress value above the maximum', () => {
  render(<ProgressBar aria-label="Review" value={11} max={10} />)

  const progress = screen.getByRole('progressbar', { name: 'Review' })
  expect(progress).toHaveAttribute('value', '10')
  expect(progress).toHaveAttribute('max', '10')
})

it('shows an empty track for a non-finite value', () => {
  render(<ProgressBar aria-label="Review" value={Infinity} />)

  expect(screen.getByRole('progressbar', { name: 'Review' })).toHaveAttribute(
    'value',
    '0',
  )
})
