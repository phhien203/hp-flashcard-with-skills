import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'preset-1',
            'preset-2',
            'preset-3',
            'preset-4-semibold',
            'preset-4-medium',
            'preset-4-regular',
            'preset-5-medium',
            'preset-5-regular',
            'preset-6',
          ],
        },
      ],
    },
  },
})

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
