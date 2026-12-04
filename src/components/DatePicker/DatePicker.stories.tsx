import type { Meta, StoryObj } from '@storybook/react-vite'
import DatePicker from './DatePicker'

const meta = {
  title: 'UI Kit/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Календар для вибору дати. Стрілки змінюють видимий місяць, а натискання на день зберігає вибір.' } },
  },
  argTypes: {
    defaultValue: { control: false, description: 'Початкова вибрана дата. Без неї календар показує поточний місяць.' },
    onDateChange: { description: 'Викликається після вибору й отримує об’єкт Date.' },
  },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const CurrentMonth: Story = {}
export const SelectedDate: Story = { args: { defaultValue: new Date(2023, 10, 2) } }
