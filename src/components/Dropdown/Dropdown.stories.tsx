import type { Meta, StoryObj } from '@storybook/react-vite'
import Dropdown from './Dropdown'

const meta = {
  title: 'UI Kit/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Кнопка зі стрілкою, що відкриває список варіантів і показує поточний вибір.' } },
  },
  args: { label: 'Період', options: ['День', 'Тиждень'], defaultValue: 'Тиждень' },
  argTypes: {
    label: { description: 'Доступна назва списку.' },
    options: { description: 'Варіанти вибору.' },
    defaultValue: { description: 'Початкове вибране значення.' },
    defaultOpen: { description: 'Відкриває список під час першого показу.' },
    onValueChange: { description: 'Викликається після вибору значення.' },
    previewHoveredValue: { description: 'Імітує наведення на рядок у прикладі.' },
  },
} satisfies Meta<typeof Dropdown>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Expanded: Story = { args: { defaultOpen: true } }
export const HoveredItem: Story = { args: { defaultOpen: true, previewHoveredValue: 'День' } }
