import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from './Button'
import { BUTTON_VARIANTS } from './buttonVariants'

const meta = {
  title: 'UI Kit/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Кнопка для запуску дії. Підтримує основне й додаткове оформлення, іконку та стан недоступності.' } },
  },
  args: { children: 'Зберегти' },
  argTypes: {
    children: { description: 'Текст або вміст кнопки.' },
    variant: { control: 'select', options: BUTTON_VARIANTS, description: 'Оформлення кнопки та наявність іконки.' },
    disabled: { description: 'Робить кнопку недоступною.' },
    showCaret: { description: 'Явно задає, чи показувати трикутну іконку.' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const WithIcon: Story = { args: { variant: 'primary-with-icon' } }
export const SecondaryWithIcon: Story = { args: { variant: 'secondary-with-icon' } }
export const Disabled: Story = { args: { disabled: true } }
