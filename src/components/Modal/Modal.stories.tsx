import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import Button from '../Button/Button'
import Modal from './Modal'

const meta = {
  title: 'UI Kit/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Модальне вікно для важливої інформації або рішення. Закривається хрестиком або клавішею Escape.' } },
  },
  args: { title: 'Видалити подію?', isOpen: false, children: 'Цю дію неможливо скасувати.', onClose: fn() },
  argTypes: {
    title: { description: 'Заголовок діалогу.' },
    children: { description: 'Вміст діалогу під заголовком.' },
    isOpen: { description: 'Визначає, чи відкритий діалог.' },
    onClose: { description: 'Викликається, коли користувач просить закрити діалог.' },
  },
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Interactive: Story = {
  render: function InteractiveModal(args) {
    const [wantsOpen, setWantsOpen] = useState<boolean | undefined>(undefined)

    return (
      <>
        <Button onClick={() => setWantsOpen(true)}>Відкрити вікно</Button>
        <Modal {...args} isOpen={wantsOpen ?? args.isOpen} onClose={() => {
          setWantsOpen(false)
          args.onClose()
        }} />
      </>
    )
  },
}
