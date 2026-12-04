import type { Meta, StoryObj } from '@storybook/react-vite'
import Textarea from './Textarea'

const meta = {
  title: 'UI Kit/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Багаторядкове поле для описів, коментарів та іншого довгого тексту.' } },
  },
  args: { label: 'Опис', placeholder: 'Введіть опис' },
  argTypes: {
    label: { description: 'Підпис поля.' },
    rows: { description: 'Початкова кількість видимих рядків.' },
    defaultValue: { description: 'Початковий текст, який можна редагувати.' },
    disabled: { description: 'Робить поле недоступним для редагування.' },
  },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}
export const Filled: Story = { args: { defaultValue: 'Короткий опис події.' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Цей опис недоступний для редагування.' } }
