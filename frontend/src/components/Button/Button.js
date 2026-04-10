import { ButtonGlobal } from "./Button.styled";

function Button({ children, onClick, size, type, style }) {
  return (
    <ButtonGlobal onClick={onClick} size={size} type={type}>
      {children}
    </ButtonGlobal>
)
}

export default Button;
