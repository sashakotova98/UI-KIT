import type { Meta, StoryObj } from '@storybook/react-vite'
import Checkbox from './Checkbox'

const meta = {
  title: 'UI Kit/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Прапорець для увімкнення або вимкнення окремої опції. Підпис можна показувати поруч.' } },
  },
  args: { label: 'Отримувати сповіщення' },
  argTypes: {
    label: { description: 'Видимий підпис. Натискання на нього перемикає прапорець.' },
    defaultChecked: { description: 'Початковий стан прапорця.' },
    disabled: { description: 'Блокує зміну стану.' },
    'aria-label': { description: 'Доступна назва для прапорця без видимого підпису.' },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const WithoutLabel: Story = { args: { label: '', 'aria-label': 'Отримувати сповіщення' } }
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }
