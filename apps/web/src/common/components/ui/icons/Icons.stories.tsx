import { expect } from 'storybook/test'

import * as Icons from '.'
import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'

const meta = preview.meta({
  title: 'Foundations/Icons',
  parameters: figmaDesign('369-1027'),
  tags: ['ai-generated'],
})

const gallery = [
  ['dots', Icons.DotsIcon],
  ['trash', Icons.TrashIcon],
  ['edit', Icons.EditIcon],
  ['brain-solid', Icons.BrainSolidIcon],
  ['angle-down', Icons.AngleDownIcon],
  ['angle-left', Icons.AngleLeftIcon],
  ['angle-right', Icons.AngleRightIcon],
  ['shuffle', Icons.ShuffleIcon],
  ['check', Icons.CheckIcon],
  ['x', Icons.XIcon],
  ['circle-plus', Icons.CirclePlusIcon],
  ['error', Icons.ErrorIcon],
  ['check-circle', Icons.CheckCircleIcon],
  ['undo-alt', Icons.UndoAltIcon],
  ['layers', Icons.LayersIcon],
  ['brain', Icons.BrainIcon],
  ['book', Icons.BookIcon],
  ['box', Icons.BoxIcon],
  ['blue sparkle', Icons.BlueSparkle],
  ['yellow sparkle', Icons.YellowSparkle],
  ['pink sparkle', Icons.PinkSparkle],
] as const

export const Gallery = meta.story({
  render: () => (
    <ul
      aria-label="Flashcard icons"
      className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-2"
    >
      {gallery.map(([name, Icon]) => (
        <li
          key={name}
          className="text-preset-6 rounded-6 bg-surface grid min-h-18 justify-items-center gap-2 p-3"
        >
          <Icon />
          {name}
        </li>
      ))}
    </ul>
  ),
})

export const NamedIcon = meta.story({
  render: () => (
    <Icons.CheckCircleIcon
      className="text-focus size-6"
      aria-label="Reviewed"
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img')).toHaveAccessibleName('Reviewed')
  },
})
