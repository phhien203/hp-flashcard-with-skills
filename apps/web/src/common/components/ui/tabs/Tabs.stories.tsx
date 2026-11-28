import { expect, fn } from 'storybook/test'

import { figmaDesign } from '../../../../../.storybook/figma'
import preview from '../../../../../.storybook/preview'
import { previewHover } from '../../../../../.storybook/previewHover'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

const meta = preview.meta({
  component: Tabs,
  args: { defaultValue: 'study' },
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Flashcard view">
        <Tab value="study">Study Mode</Tab>
        <Tab value="all">All Cards</Tab>
      </TabList>
      <TabPanel value="study" className="mt-4">
        Practice one card at a time.
      </TabPanel>
      <TabPanel value="all" className="mt-4">
        Browse every card in the deck.
      </TabPanel>
    </Tabs>
  ),
  parameters: figmaDesign('393-871'),
  tags: ['ai-generated', 'autodocs'],
})

export const Default = meta.story({})
export const CurrentHover = meta.story({
  play: async ({ canvas }) => {
    const tab = canvas.getByRole('tab', { selected: true })
    previewHover(tab)
    await expect(getComputedStyle(tab).backgroundColor).toBe(
      'rgb(248, 203, 70)',
    )
  },
})
export const InactiveHover = meta.story({
  play: async ({ canvas }) => {
    const tab = canvas.getByRole('tab', { selected: false })
    previewHover(tab)
    await expect(getComputedStyle(tab).borderColor).toBe('rgb(46, 20, 1)')
  },
})
export const CurrentFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    const tab = canvas.getByRole('tab', { selected: true })
    await expect(tab).toHaveFocus()
    await expect(getComputedStyle(tab).outlineColor).toBe('rgb(80, 114, 199)')
  },
})
export const InactiveFocus = meta.story({
  args: { activationMode: 'manual', onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    const allCards = canvas.getByRole('tab', { name: 'All Cards' })
    await expect(allCards).toHaveFocus()
    await expect(allCards).toHaveAttribute('aria-selected', 'false')
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})
export const KeyboardNavigation = meta.story({
  args: { onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(
      canvas.getByRole('tabpanel', { name: 'All Cards' }),
    ).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledWith('all')
  },
})
