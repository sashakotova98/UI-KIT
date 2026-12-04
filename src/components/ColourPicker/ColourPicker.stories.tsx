import type { Meta, StoryObj } from '@storybook/react-vite'
import ColourPicker from './ColourPicker'

const colours = [
  { label: 'Малиновий', value: '#e00058' },
  { label: 'Помаранчевий', value: '#e65e36' },
  { label: 'Жовтий', value: '#dfc257' },
  { label: 'Зелений', value: '#11aa68' },
  { label: 'Блакитний', value: '#3a98d9' },
  { label: 'Фіолетовий', value: '#882b9d' },
]

const meta = {
  title: 'UI Kit/ColourPicker',
  component: ColourPicker,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Палітра для вибору одного кольору. Вибраний зразок позначається рамкою.' } },
  },
  args: { colours },
  argTypes: {
    label: { description: 'Підпис палітри.' },
    colours: { description: 'Список кольорів з доступними назвами та CSS-значеннями.' },
    defaultValue: { description: 'Значення кольору, вибраного під час першого показу.' },
    name: { description: 'Ім’я групи полів для надсилання форми.' },
    onColourChange: { description: 'Викликається після вибору кольору.' },
  },
} satisfies Meta<typeof ColourPicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { label: 'Колір' } }
export const ColourPicked: Story = { args: { label: 'Колір', defaultValue: '#e00058' } }
