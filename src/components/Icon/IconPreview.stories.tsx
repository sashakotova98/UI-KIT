import type { Meta, StoryObj } from '@storybook/react-vite'
import IconPreview from './IconPreview'

const meta = {
  title: 'UI Kit/Icon',
  component: IconPreview,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Каталог іконок набору. Містить SVG з макета та іконки Lucide.' } },
  },
} satisfies Meta<typeof IconPreview>

export default meta
type Story = StoryObj<typeof meta>

export const Gallery: Story = {}
