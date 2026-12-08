import type { Meta, StoryObj } from '@storybook/react-vite'
import Dropdown from './Dropdown'

const periods = [
  { value: 'day', label: 'День' },
  { value: 'week', label: 'Тиждень' },
]

const meta = {
  title: 'UI Kit/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Кнопка зі стрілкою, що відкриває список варіантів і показує поточний вибір.' } },
  },
  args: { label: 'Період', options: periods, defaultValue: 'week' },
  argTypes: {
    label: { description: 'Доступна назва списку.' },
    options: { description: 'Варіанти вибору у форматі { value, label }.' },
    defaultValue: { description: 'Початкове вибране значення.' },
    defaultOpen: { description: 'Відкриває список під час першого показу.' },
    placeholder: { description: 'Текст кнопки, коли нічого не вибрано.' },
    onValueChange: { description: 'Викликається після вибору значення.' },
  },
} satisfies Meta<typeof Dropdown>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Expanded: Story = { args: { defaultOpen: true } }
