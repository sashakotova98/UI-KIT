import CheckboxPreview from './components/Checkbox/CheckboxPreview'
import ButtonPreview from './components/Button/ButtonPreview'
import ColourPickerPreview from './components/ColourPicker/ColourPickerPreview'
import DatePickerPreview from './components/DatePicker/DatePickerPreview'
import DropdownPreview from './components/Dropdown/DropdownPreview'
import IconPreview from './components/Icon/IconPreview'
import InputPreview from './components/Input/InputPreview'
import LinkPreview from './components/Link/LinkPreview'
import Navbar from './components/Navbar/Navbar'
import SelectMenuPreview from './components/SelectMenu/SelectMenuPreview'
import TextareaPreview from './components/Textarea/TextareaPreview'
import ToastPreview from './components/Toast/ToastPreview'
import ThemeProvider from './theme/ThemeProvider'
import ModalPreview from './components/Modal/ModalPreview'

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />

      <main className="kit">
        <ButtonPreview />
        <LinkPreview />
        <InputPreview />
        <CheckboxPreview />
        <IconPreview />
        <ModalPreview />
        <SelectMenuPreview />
        <TextareaPreview />
        <DatePickerPreview />
        <DropdownPreview />
        <ColourPickerPreview />
        <ToastPreview />
      </main>
    </ThemeProvider>
  )
}
