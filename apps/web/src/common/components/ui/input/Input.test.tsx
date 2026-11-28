import * as React from 'react'
import { expect, it } from 'vite-plus/test'

import { render, screen } from '@/test/render'
import { Input } from './Input'

it('keeps caller-provided help when an error is shown', () => {
  const inputRef = React.createRef<HTMLInputElement>()
  const { rerender } = render(
    <>
      <p id="term-help">Use a short phrase.</p>
      <Input
        ref={inputRef}
        id="term"
        name="term"
        label="Term"
        aria-describedby="term-help"
        error="Enter a term."
      />
    </>,
  )
  const field = screen.getByRole('textbox', { name: 'Term' })

  expect(inputRef.current).toBe(field)
  expect(field).toHaveAccessibleDescription('Use a short phrase. Enter a term.')
  expect(field).toBeInvalid()
  expect(field).toHaveAttribute('name', 'term')

  rerender(
    <>
      <p id="term-help">Use a short phrase.</p>
      <Input id="term" name="term" label="Term" aria-describedby="term-help" />
    </>,
  )

  expect(field).toHaveAccessibleDescription('Use a short phrase.')
  expect(field).toBeValid()
})
