import type { Meta, StoryObj } from '@storybook/react-vite'
import SelectMenu from './SelectMenu'

const times = ['12:00', '12:15', '12:30', '12:45', '13:00']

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
    options: { description: 'Доступні значення для вибору.' },
    defaultValue: { description: 'Початкове вибране значення.' },
    defaultOpen: { description: 'Відкриває список під час першого показу.' },
    onValueChange: { description: 'Викликається після вибору значення.' },
    previewHoveredValue: { description: 'Імітує наведення на рядок у прикладі.' },
  },
} satisfies Meta<typeof SelectMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const SelectedItem: Story = { args: { defaultOpen: true } }
export const HoveredItem: Story = { args: { defaultOpen: true, previewHoveredValue: '12:45' } }
