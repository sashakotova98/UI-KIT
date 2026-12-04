import type { Meta, StoryObj } from '@storybook/react-vite'
import Input from './Input'

const meta = {
  title: 'UI Kit/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Однорядкове поле з підписом, підтримкою повідомлень про помилку та показом пароля.' } },
  },
  args: { label: 'Ім’я користувача', placeholder: 'Введіть ім’я користувача' },
  argTypes: {
    label: { description: 'Підпис поля.' },
    placeholder: { description: 'Підказка для порожнього поля.' },
    defaultValue: { description: 'Початковий текст, який можна редагувати.' },
    type: { description: 'Тип поля. Для пароля додається кнопка показу символів.' },
    error: { description: 'Повідомлення про помилку під полем.' },
    required: { description: 'Позначає поле як обов’язкове.' },
    disabled: { description: 'Робить поле недоступним для редагування.' },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = { args: { required: true } }
export const Filled: Story = { args: { defaultValue: 'QuantumSphinx23' } }
export const Password: Story = {
  args: { label: 'Пароль', type: 'password', placeholder: 'Введіть пароль', defaultValue: 'DemoPass' },
}
export const Disabled: Story = { args: { defaultValue: 'QuantumSphinx23', disabled: true } }
export const Error: Story = { args: { defaultValue: 'ab', error: 'Введіть щонайменше три символи.' } }
