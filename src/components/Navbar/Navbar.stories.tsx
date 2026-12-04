import type { Meta, StoryObj } from '@storybook/react-vite'
import ThemeProvider from '../../theme/ThemeProvider'
import Navbar from './Navbar'

const meta = {
  title: 'UI Kit/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Верхня панель UI Kit з перемикачем світлої та темної тем. Використовує ThemeProvider.' } },
  },
  decorators: [(Story) => <ThemeProvider><Story /></ThemeProvider>],
} satisfies Meta<typeof Navbar>

export default meta
type Story = StoryObj<typeof meta>

export const ThemeSwitch: Story = {}
