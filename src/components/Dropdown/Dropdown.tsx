import SelectMenu, { type SelectMenuProps } from '../SelectMenu/SelectMenu'

type DropdownProps = Omit<SelectMenuProps, 'appearance'>

export default function Dropdown(props: DropdownProps) {
  return <SelectMenu {...props} appearance="dropdown" />
}
