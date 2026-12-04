import type { Meta, StoryObj } from '@storybook/react-vite'
import ModalContent from './ModalContent'

const meta = {
  title: 'UI Kit/ModalContent',
  component: ModalContent,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Картка з заголовком і вмістом. Цю розмітку використовують діалог і його попередній перегляд.' } },
  },
  args: { title: 'Заголовок', children: 'Приклад вмісту модального вікна.' },
  argTypes: {
    title: { description: 'Заголовок картки.' },
    children: { description: 'Вміст під заголовком.' },
    onClose: { description: 'Додає робочу кнопку закриття.' },
  },
} satisfies Meta<typeof ModalContent>

export default meta
type Story = StoryObj<typeof meta>

export const Preview: Story = {}
