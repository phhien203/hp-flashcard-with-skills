import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'

const meta = preview.meta({
  title: 'Foundations/Tokens',
  tags: ['ai-generated'],
})

const colors = [
  ['neutral-900', 'bg-neutral-900'],
  ['neutral-600', 'bg-neutral-600'],
  ['neutral-100', 'bg-neutral-100'],
  ['neutral-0', 'bg-neutral-0'],
  ['yellow-500', 'bg-yellow-500'],
  ['blue-400', 'bg-blue-400'],
  ['blue-600', 'bg-blue-600'],
  ['teal-400', 'bg-teal-400'],
  ['pink-400', 'bg-pink-400'],
  ['pink-500', 'bg-pink-500'],
  ['pink-700', 'bg-pink-700'],
] as const

const typography = [
  ['Preset 1 · 40 / 32 / 24', 'text-preset-1'],
  ['Preset 2 · 24', 'text-preset-2'],
  ['Preset 3 · 20', 'text-preset-3'],
  ['Preset 4 · Semibold', 'text-preset-4-semibold'],
  ['Preset 4 · Medium', 'text-preset-4-medium'],
  ['Preset 4 · Regular', 'text-preset-4-regular'],
  ['Preset 5 · Medium', 'text-preset-5-medium'],
  ['Preset 5 · Regular', 'text-preset-5-regular'],
  ['Preset 6 · 12', 'text-preset-6'],
] as const

const spaces = [
  [0, 0, 'w-0'],
  [25, 2, 'w-2px'],
  [50, 4, 'w-1'],
  [75, 6, 'w-6px'],
  [100, 8, 'w-2'],
  [125, 10, 'w-10px'],
  [150, 12, 'w-3'],
  [200, 16, 'w-4'],
  [250, 20, 'w-5'],
  [300, 24, 'w-6'],
  [400, 32, 'w-8'],
  [500, 40, 'w-10'],
  [600, 48, 'w-12'],
  [800, 64, 'w-16'],
  [1000, 80, 'w-20'],
  [1200, 96, 'w-24'],
  [1400, 112, 'w-28'],
  [1600, 128, 'w-32'],
  [1800, 140, 'w-35'],
] as const

const radii = [
  'rounded-0',
  'rounded-4',
  'rounded-6',
  'rounded-8',
  'rounded-10',
  'rounded-12',
  'rounded-16',
  'rounded-20',
  'rounded-24',
  'rounded-full',
]

const shadows = [
  'shadow-hard-xs',
  'shadow-hard-sm',
  'shadow-hard',
  'shadow-hard-lg',
  'shadow-tab',
]

export const Color = meta.story({
  parameters: figmaDesign('300-77'),
  render: () => (
    <ul
      aria-label="Color palette"
      className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-4"
    >
      {colors.map(([name, color]) => (
        <li key={name} className="text-preset-5-medium">
          <div
            className={`rounded-6 border-border mb-2 h-12 border ${color}`}
          />
          {name}
        </li>
      ))}
    </ul>
  ),
})

export const Typography = meta.story({
  parameters: figmaDesign('300-47'),
  render: () => (
    <dl className="grid gap-4">
      {typography.map(([name, utility]) => (
        <div key={name}>
          <dt className="text-preset-6 text-muted-foreground">{name}</dt>
          <dd className={utility}>
            The quick brown fox jumps over the lazy dog.
          </dd>
        </div>
      ))}
    </dl>
  ),
})

export const Spacing = meta.story({
  parameters: figmaDesign('300-351'),
  render: () => (
    <ul aria-label="Spacing scale" className="grid gap-2">
      {spaces.map(([name, pixels, utility]) => (
        <li key={name} className="text-preset-5-medium flex items-center gap-4">
          <span className="w-36">
            Spacing {name} · {pixels}px
          </span>
          <div className={`bg-primary h-3 ${utility}`} />
        </li>
      ))}
    </ul>
  ),
})

export const Radii = meta.story({
  parameters: figmaDesign('300-458'),
  render: () => (
    <ul aria-label="Radius scale" className="flex flex-wrap gap-4">
      {radii.map((utility) => (
        <li key={utility} className="text-preset-5-medium">
          <div
            className={`border-border bg-primary mb-2 size-14 border ${utility}`}
          />
          {utility}
        </li>
      ))}
    </ul>
  ),
})

export const Shadows = meta.story({
  parameters: figmaDesign('350-2604'),
  render: () => (
    <ul aria-label="Shadow scale" className="flex flex-wrap gap-6">
      {shadows.map((utility) => (
        <li key={utility} className="text-preset-5-medium">
          <div
            className={`rounded-8 border-border bg-surface mb-2 size-14 border ${utility}`}
          />
          {utility}
        </li>
      ))}
    </ul>
  ),
})
