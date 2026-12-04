import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import Button from '../Button/Button'
import Toast from './Toast'

const meta = {
  title: 'UI Kit/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Коротке сповіщення про результат дії. Користувач може закрити його хрестиком.' } },
  },
  args: { message: 'Подію видалено', onClose: fn() },
  argTypes: {
    message: { description: 'Текст сповіщення.' },
    onClose: { description: 'Викликається після натискання на хрестик.' },
  },
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Dismissible: Story = {
  render: function DismissibleToast(args) {
    const [visible, setVisible] = useState(true)

    return visible ? (
      <Toast {...args} onClose={() => {
        setVisible(false)
        args.onClose()
      }} />
    ) : (
      <Button onClick={() => setVisible(true)}>Показати знову</Button>
    )
  },
}
