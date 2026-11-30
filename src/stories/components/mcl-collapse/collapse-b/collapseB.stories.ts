import {
  booleanControllers,
  colorControllers,
  headingLevelControllers,
  headingTextControllers,
  textControllers,
} from '@/assets/composables'
import { MclCollapseB } from '@/components/mcl-collapse/lib'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, waitFor } from 'storybook/test'
import CollapseBAccordion from './CollapseBAccordion.vue'

const meta: Meta<typeof MclCollapseB> = {
  title: 'Components/Collapse/MclCollapseB',
  component: MclCollapseB,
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
        'heading element that wraps the trigger; unset: no heading (the look comes from title-size)',
      category: 'Title Block',
    }),
    titleSize: headingTextControllers({
      name: 'title-size',
      required: false,
      description: 'assigns the size of title text',
      defaultValue: 'md',
      category: 'Title Block',
    }),
    titleColor: colorControllers({
      name: 'title-color',
      required: false,
      description: 'assigns the color of title text',
      defaultValue: 'light-1',
      category: 'Title Block',
    }),
    borderColor: colorControllers({
      name: 'border-color',
      required: false,
      description: 'assigns border color',
      defaultValue: 'light-3',
      category: 'Border',
    }),
    rounded: booleanControllers({
      name: 'rounded',
      required: false,
      description: 'adds rounded corner',
      defaultValue: true,
      category: 'Border',
    }),
    showShadow: booleanControllers({
      name: 'show-shadow',
      required: false,
      description: 'adds drop shadow on border of component',
      defaultValue: true,
      category: 'Border',
    }),
    bgColor: colorControllers({
      name: 'bg-color',
      required: false,
      description: 'assigns background color of component',
      defaultValue: 'light-1',
      category: 'Colors',
    }),
    triggerBgColor: colorControllers({
      name: 'trigger-bg-color',
      required: false,
      description: 'assigns background color of tab button',
      defaultValue: 'primary',
      category: 'Colors',
    }),
    iconColor: colorControllers({
      name: 'icon-color',
      required: false,
      description: 'assigns color of chevron icon at the footer',
      defaultValue: 'light-1',
      category: 'Colors',
    }),
  },
  args: {
    collapseId: 'my-collapse-b',
    title: 'Collapse B',
    titleColor: 'light-1',
    titleSize: 'md',
    borderColor: 'light-3',
    bgColor: 'light-1',
    triggerBgColor: 'primary',
    iconColor: 'light-1',
    rounded: true,
    showShadow: true,
    visible: false,
  },
}

export default meta

type Story = StoryObj<typeof MclCollapseB>

export const MclCollapseBExample: Story = {
  render: (args) => ({
    components: { 'mcl-collapse-b': MclCollapseB },
    setup() {
      return { args }
    },
    template:
      '<mcl-collapse-b v-bind="args"><div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo fuga quo incidunt a blanditiis mollitia ea est? Fugit voluptate expedita magni vitae iste. Nulla aperiam voluptate ullam dolor officiis earum quis aliquam at ducimus porro. Quidem, molestias! Voluptates perferendis distinctio ipsam dicta optio non praesentium, maiores commodi. Natus, ducimus doloremque?</div></mcl-collapse-b>',
  }),
}

export const AccordionExample: Story = {
  render: () => ({
    components: { 'collapse-b-accordion': CollapseBAccordion },
    template: '<collapse-b-accordion></collapse-b-accordion>',
  }),
  // An accordion of sections shows the recommended pattern: each trigger
  // inside an h3 (#137).
  play: async ({ canvas }) => {
    const headings = canvas.getAllByRole('heading', { level: 3 })
    await expect(headings).toHaveLength(4)
    for (const heading of headings) {
      await expect(heading.querySelector('button')).not.toBeNull()
    }
  },
}

export const MclCollapseBOpened: Story = {
  ...MclCollapseBExample,
  name: 'MclCollapseB Opened',
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Collapse B/ })
    await userEvent.click(trigger)
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'true'),
    )
    await waitFor(() => expect(canvas.getByRole('region')).toBeVisible())
  },
}

// With titleLevel set, the trigger sits inside that heading (#137).
export const MclCollapseBWithHeading: Story = {
  ...MclCollapseBExample,
  name: 'MclCollapseB With Heading',
  args: { titleLevel: 'h2' },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', {
      level: 2,
      name: 'Collapse B',
    })
    const trigger = canvas.getByRole('button', { name: 'Collapse B' })
    await expect(heading).toContainElement(trigger)
  },
}
