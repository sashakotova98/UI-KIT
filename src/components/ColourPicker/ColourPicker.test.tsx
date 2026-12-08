import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import ColourPicker from './ColourPicker'
import styles from './ColourPicker.module.css'


const COLOURS = [
  { label: 'Red', value: '#ff0000' },
  { label: 'Green', value: '#00ff00' },
  { label: 'Blue', value: '#0000ff' },
]

describe('ColourPicker', () => {
  //fieldset and legend are used to group related form elements and provide a caption for the group
  it('renders default label and all colour options unchecked', () => {
    render(<ColourPicker colours={COLOURS} />)
    expect(screen.getByRole('group', { name: 'Colour' })).toBeInTheDocument()
    for (const { label } of COLOURS) {
      const radio = screen.getByRole('radio', { name: label })
      expect(radio).not.toBeChecked()
      expect(radio).toHaveClass(styles.swatch)
    }
  })

  it('renders with a custom label', () => {
    render(<ColourPicker colours={COLOURS} label="Accent" />)
    expect(screen.getByRole('group', { name: 'Accent' })).toBeInTheDocument()
  })

  it('renders with a default selected colour', () => {
    render(<ColourPicker colours={COLOURS} defaultValue="#00ff00" />)
    expect(screen.getByRole('radio', { name: 'Green' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Red' })).not.toBeChecked()
    expect(screen.getByRole('radio', { name: 'Blue' })).not.toBeChecked()
  })

  it('calls onColourChange when a colour is selected', async () => {
    const user = userEvent.setup()
    const handleColourChange = vi.fn()
    render(<ColourPicker colours={COLOURS} onColourChange={handleColourChange} />)
    const redRadio = screen.getByRole('radio', { name: 'Red' })
    const blueRadio = screen.getByRole('radio', { name: 'Blue' })
    await user.click(redRadio)
    expect(redRadio).toBeChecked()
    expect(handleColourChange).toHaveBeenCalledWith('#ff0000')
    await user.click(blueRadio)
    expect(blueRadio).toBeChecked()
    expect(redRadio).not.toBeChecked()
    expect(handleColourChange).toHaveBeenCalledWith('#0000ff')
  })

  it('applies custom name to all radio inputs', () => {
    render(<ColourPicker colours={COLOURS} name="theme-colour" />)
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAttribute('name', 'theme-colour')
    }
  })

  it('keeps radio groups independent when name is omitted', async () => {
    const user = userEvent.setup()
    render(
      <>
        <ColourPicker label="Primary" colours={COLOURS} />
        <ColourPicker label="Secondary" colours={COLOURS} />
      </>,
    )
    const primaryGroup = screen.getByRole('group', { name: 'Primary' })
    const secondaryGroup = screen.getByRole('group', { name: 'Secondary' })
    const primaryRed = within(primaryGroup).getByRole('radio', { name: 'Red' })
    const secondaryBlue = within(secondaryGroup).getByRole('radio', { name: 'Blue' })
    await user.click(primaryRed)
    await user.click(secondaryBlue)
    expect(primaryRed).toBeChecked()
    expect(secondaryBlue).toBeChecked()
  })
})
