import type { Meta, StoryObj } from '@storybook/react-vite'
import Link from './Link'

const meta = {
  title: 'UI Kit/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Посилання для переходу до сторінки або розділу. Підтримує стан недоступності.' } },
  },
  args: { href: '#приклад', children: 'Докладніше' },
  argTypes: {
    href: { description: 'Адреса переходу.' },
    children: { description: 'Видимий текст посилання.' },
    disabled: { description: 'Прибирає можливість переходу.' },
  },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
