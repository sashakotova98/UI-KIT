import type { Meta, StoryObj } from '@storybook/react-vite'
import SelectMenu from './SelectMenu'

const times = [
  { value: '12:00', label: '12:00' },
  { value: '12:15', label: '12:15' },
  { value: '12:30', label: '12:30' },
  { value: '12:45', label: '12:45' },
  { value: '13:00', label: '13:00' },
]

const meta = {
  title: 'UI Kit/SelectMenu',
  component: SelectMenu,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Поле для вибору одного значення зі списку. Підтримує керування мишею та клавіатурою.' } },
  },
  args: { label: 'Час', options: times, defaultValue: '12:30' },
  argTypes: {
    label: { description: 'Підпис поля.' },
    options: { description: 'Список варіантів у форматі { value, label }.' },
    defaultValue: { description: 'Початкове вибране значення.' },
    defaultOpen: { description: 'Відкриває список під час першого показу.' },
    placeholder: { description: 'Текст кнопки, коли нічого не вибрано.' },
    onValueChange: { description: 'Викликається після вибору значення.' },
  },
} satisfies Meta<typeof SelectMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SelectedItem: Story = { args: { defaultOpen: true } }
export const WithoutDefaultValue: Story = { args: { defaultValue: undefined } }
