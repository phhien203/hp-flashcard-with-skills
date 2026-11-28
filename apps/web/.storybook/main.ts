import { defineMain } from '@storybook/nextjs-vite/node'

export default defineMain({
  stories: [
    {
      directory: '../src/common/components/ui',
      files: '**/*.stories.tsx',
      titlePrefix: 'UI',
    },
    '../src/features/**/*.stories.tsx',
  ],
  addons: [
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-designs',
  ],
  framework: '@storybook/nextjs-vite',
  typescript: { reactDocgen: 'react-docgen' },
})
