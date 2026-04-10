import { SelectWrapper, Select, Icon } from "./Select.style";

function SelectOption({ id, name, value, children, onChange }) {
  return (
    <SelectWrapper>
      <Select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        >
          {children}
      </Select>
      <Icon />
    </SelectWrapper>
  )
}

export default SelectOption;