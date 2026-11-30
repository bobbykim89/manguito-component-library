import {
  booleanControllers,
  colorControllers,
  headingLevelControllers,
  headingTextControllers,
  textControllers,
} from '@/assets/composables'
import { MclCollapseA } from '@/components/mcl-collapse/lib'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, waitFor } from 'storybook/test'
import CollapseAAccordion from './CollapseAAccordion.vue'
import CollapseATabSlotExample from './CollapseATabSlotExample.vue'

const meta: Meta<typeof MclCollapseA> = {
  title: 'Components/Collapse/MclCollapseA',
  component: MclCollapseA,
  parameters: {
    a11y: { test: 'error' },
  },
  argTypes: {
    collapseId: textControllers({
      name: 'collapse-id',
      required: true,
      description: 'assigns id of collapse component',
      defaultValue: undefined,
      category: 'ID',
    }),
    visible: booleanControllers({
      name: 'visible',
      required: false,
      description: 'opens collapse component at the default',
      defaultValue: false,
      category: 'Controls',
    }),
    title: textControllers({
      name: 'title',
      required: true,
      description: 'assigns title text on the tab',
      defaultValue: undefined,
      category: 'Title Block',
    }),
    titleLevel: headingLevelControllers({
      name: 'title-level',
      required: false,
      description:
        'heading element that wraps the trigger (the look comes from title-size)',
      defaultValue: 'h3',
      category: 'Title Block',
    }),
    titleSize: headingTextControllers({
      name: 'title-size',
      required: false,
      description: 'assigns the size of title text',
      defaultValue: 'sm',
      category: 'Title Block',
    }),
    titleColor: colorControllers({
      name: 'title-color',
      required: false,
      description: 'assigns the color of title text',
      defaultValue: 'dark-3',
      category: 'Title Block',
    }),
    borderColor: colorControllers({
      name: 'border-color',
      required: false,
      description: 'assigns border color',
      defaultValue: 'light-4',
      category: 'Border',
    }),
    rounded: booleanControllers({
      name: 'rounded',
      required: false,
      description: 'adds rounded corner',
      defaultValue: false,
      category: 'Border',
    }),
    bgColor: colorControllers({
      name: 'bg-color',
      required: false,
      description: 'assigns background color of tab and footer',
      defaultValue: 'white',
      category: 'Colors',
    }),
    contentBgColor: colorControllers({
      name: 'content-bg-color',
      required: false,
      description: 'assigns background color of content block',
      defaultValue: 'light-2',
      category: 'Colors',
    }),
    iconColor: colorControllers({
      name: 'icon-color',
      required: false,
      description: 'assigns color of chevron icon at the footer',
      defaultValue: 'dark-3',
      category: 'Colors',
    }),
    showHighlight: booleanControllers({
      name: 'show-highlight',
      required: false,
      description: 'displays highlight on the left side of component',
      defaultValue: true,
      category: 'Highlight',
    }),
    highlightColor: colorControllers({
      name: 'highlight-color',
      required: false,
      description: 'assigns highlight color',
      defaultValue: 'secondary',
      category: 'Highlight',
    }),
  },
  args: {
    collapseId: 'my-collapse-component',
    borderColor: 'light-4',
    rounded: false,
    showHighlight: true,
    highlightColor: 'secondary',
    title: 'MCL Collapse A',
    titleLevel: 'h3',
    titleSize: 'sm',
    titleColor: 'dark-3',
    visible: false,
    iconColor: 'dark-3',
    bgColor: 'white',
    contentBgColor: 'light-2',
  },
}

export default meta

type Story = StoryObj<typeof MclCollapseA>

export const MclCollapseAExample: Story = {
  render: (args) => ({
    components: { 'mcl-collapse-a': MclCollapseA },
    setup() {
      return { args }
    },
    template:
      '<mcl-collapse-a v-bind="args"><template #content><div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo fuga quo incidunt a blanditiis mollitia ea est? Fugit voluptate expedita magni vitae iste. Nulla aperiam voluptate ullam dolor officiis earum quis aliquam at ducimus porro. Quidem, molestias! Voluptates perferendis distinctio ipsam dicta optio non praesentium, maiores commodi. Natus, ducimus doloremque?</div></template></mcl-collapse-a>',
  }),
}

export const MclCollapseAExample2: Story = {
  render: () => ({
    components: {
      'collapse-a-tab-slot-example': CollapseATabSlotExample,
    },
    template: '<collapse-a-tab-slot-example></collapse-a-tab-slot-example>',
  }),
}

export const AccordionExample: Story = {
  render: () => ({
    components: {
      'collapse-a-accordion': CollapseAAccordion,
    },
    template: '<collapse-a-accordion></collapse-a-accordion>',
  }),
}

export const MclCollapseAOpened: Story = {
  ...MclCollapseAExample,
  name: 'MclCollapseA Opened',
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /MCL Collapse A/ })
    await userEvent.click(trigger)
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'true'),
    )
    await waitFor(() => expect(canvas.getByRole('region')).toBeVisible())
  },
}

// The heading wraps the trigger, and the trigger works from the keyboard (#137).
export const MclCollapseAKeyboard: Story = {
  ...MclCollapseAExample,
  name: 'MclCollapseA Keyboard',
  play: async ({ canvas, userEvent }) => {
    const heading = canvas.getByRole('heading', {
      level: 3,
      name: 'MCL Collapse A',
    })
    const trigger = canvas.getByRole('button', { name: 'MCL Collapse A' })
    await expect(heading).toContainElement(trigger)
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'true'),
    )
  },
}

// The tab-slot toggle is a real button: reachable with Tab, named, and it
// reports its pressed state without toggling the panel (#137).
export const MclCollapseATabSlotKeyboard: Story = {
  ...MclCollapseAExample2,
  name: 'MclCollapseA Tab Slot Keyboard',
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', {
      name: 'MCL Collapse A Example',
    })
    trigger.focus()
    await userEvent.tab()
    const toggle = canvas.getByRole('button', { name: 'Mark as done' })
    await expect(toggle).toHaveFocus()
    // Same box as the old <div>: the button must not sit on a text line,
    // which would grow the tab-slot wrapper and lift the icon.
    const icon = toggle.querySelector('svg')!
    await expect(toggle.parentElement!.getBoundingClientRect().height).toBe(
      icon.getBoundingClientRect().height,
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await userEvent.keyboard(' ')
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}
