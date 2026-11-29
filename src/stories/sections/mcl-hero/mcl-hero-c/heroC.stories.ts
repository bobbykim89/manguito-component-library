import {
  bodyTextControllers,
  booleanControllers,
  colorControllers,
  headingLevelControllers,
  headingTextControllers,
  textControllers,
} from '@/assets/composables'
import { MclHeroC } from '@/components/mcl-hero/lib'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, within } from 'storybook/test'

const meta: Meta<typeof MclHeroC> = {
  title: 'Sections/Hero/MclHeroC',
  component: MclHeroC,
  parameters: {
    a11y: { test: 'error' },
  },
  argTypes: {
    title: textControllers({
      name: 'title',
      required: true,
      description: 'assigns title text of component',
      category: 'Title Block',
    }),
    titleLevel: headingLevelControllers({
      name: 'title-level',
      required: false,
      description: 'assigns heading level for title text',
      defaultValue: 'h1',
      category: 'Title Block',
    }),
    titleSize: headingTextControllers({
      name: 'title-size',
      required: false,
      description: 'assigns heading text size',
      defaultValue: 'md',
      category: 'Title Block',
    }),
    titleColor: colorControllers({
      name: 'title-color',
      required: false,
      description: 'assigns color of heading text',
      defaultValue: 'dark-3',
      category: 'Title Block',
    }),
    showTitleShadow: booleanControllers({
      name: 'show-title-shadow',
      required: false,
      description: 'whether or not to add drop shadow on title text',
      defaultValue: true,
      category: 'Title Block',
    }),
    showHighlight: booleanControllers({
      name: 'show-highlight',
      required: false,
      description: 'whether or not to display highlight under title text',
      defaultValue: true,
      category: 'Highlight',
    }),
    highlightColor: colorControllers({
      name: 'highlight-color',
      required: false,
      description: 'assigns color of highlight',
      defaultValue: 'primary',
      category: 'Highlight',
    }),
    showLabel: booleanControllers({
      name: 'show-label',
      required: false,
      description: 'whether or not to display label above title text',
      defaultValue: true,
      category: 'Label',
    }),
    labelText: textControllers({
      name: 'label-text',
      required: false,
      description: 'assigns label text',
      category: 'Label',
    }),
    labelTextSize: bodyTextControllers({
      name: 'label-text-size',
      required: false,
      description: 'assigns label text size',
      defaultValue: 'md',
      category: 'Label',
    }),
    labelTextColor: colorControllers({
      name: 'label-text-color',
      required: false,
      description: 'assigns label text color',
      defaultValue: 'light-3',
      category: 'Label',
    }),
    labelBgColor: colorControllers({
      name: 'label-bg-color',
      required: false,
      description: 'assigns label background color',
      defaultValue: 'dark-3',
      category: 'Label',
    }),
    imageSource: textControllers({
      name: 'image-source',
      required: true,
      description: 'assigns url for background image',
      category: 'Background',
    }),
    imageAlt: textControllers({
      name: 'image-alt',
      required: false,
      description:
        'describes an informative image for screen readers; leave unset for a decorative one',
      category: 'Background',
    }),
    showGradient: booleanControllers({
      name: 'show-gradient',
      required: false,
      description: 'whether or not to add gradient on background',
      defaultValue: true,
      category: 'Background',
    }),
    gradientColor: colorControllers({
      name: 'gradient-color',
      required: false,
      description: 'assigns color of background gradient',
      defaultValue: 'primary',
      category: 'Background',
    }),
  },
  args: {
    title: 'MCL Hero C',
    titleLevel: 'h1',
    titleSize: 'md',
    titleColor: 'dark-3',
    showTitleShadow: true,
    showHighlight: true,
    imageSource:
      'https://res.cloudinary.com/dwgni1x3t/image/upload/c_scale,w_1200/q_auto/v1650675406/ManguitoPage/hl38duquvda0ilultyqb.jpg',
    imageAlt: 'A rosy-faced lovebird perched on a cable beside a keyboard',
    showGradient: true,
    highlightColor: 'primary',
    gradientColor: 'primary',
    showLabel: true,
    labelText: 'Lorem Ipsum',
    labelTextSize: 'md',
    labelTextColor: 'light-1',
    labelBgColor: 'dark-3',
  },
}

export default meta

type Story = StoryObj<typeof MclHeroC>

export const MclHeroCExample: Story = {
  render: (args) => ({
    components: { 'mcl-hero-c': MclHeroC },
    setup() {
      return { args }
    },
    template: '<mcl-hero-c v-bind="args"></mcl-hero-c>',
  }),
}

export const MclHeroCSlotExample: Story = {
  render: (args) => ({
    components: { 'mcl-hero-c': MclHeroC },
    setup() {
      return { args }
    },
    template:
      '<mcl-hero-c v-bind="args"><div class="bg-light-2/60 p-xs sm:p-sm lg:p-md rounded-md">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat odio voluptate fuga quibusdam nostrum veritatis similique aperiam nobis debitis, excepturi id culpa quasi quos totam obcaecati deserunt ea quis sit quisquam alias nihil omnis! Aut culpa architecto repellat minima adipisci porro consequatur, officiis facere ea quos officia fugiat atque quia?</div></mcl-hero-c>',
  }),
}

// Content taller than the screen: the section grows instead of clipping it (#134).
export const MclHeroCTallContent: Story = {
  name: 'MclHeroC Tall Content',
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: (args) => ({
    components: { 'mcl-hero-c': MclHeroC },
    setup() {
      const paragraphs = Array.from(
        { length: 12 },
        (_, i) =>
          `Paragraph ${i + 1}: lovebirds are small, social parrots that live in pairs and flocks.`,
      )
      return { args, paragraphs }
    },
    template: `<mcl-hero-c v-bind="args"><div class="rounded-md bg-light-2/60 p-xs">
      <p v-for="text in paragraphs" :key="text" class="mb-xs">{{ text }}</p>
      <p>End of hero</p></div></mcl-hero-c>`,
  }),
  play: async ({ canvasElement }) => {
    const section = canvasElement.querySelector('section')!
    const last = within(canvasElement).getByText('End of hero')
    await expect(section.getBoundingClientRect().height).toBeGreaterThan(
      window.innerHeight,
    )
    await expect(section.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(
      last.getBoundingClientRect().bottom,
    )
    await expect(section.scrollHeight).toBeLessThanOrEqual(
      section.clientHeight + 1,
    )
  },
}
