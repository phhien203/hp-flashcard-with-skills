'use client'

import { useFormStatus } from 'react-dom'

import { Button } from '@/common/components/ui/button'

export const SubmitButton = () => {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Signing…' : 'Sign'}
    </Button>
  )
}
