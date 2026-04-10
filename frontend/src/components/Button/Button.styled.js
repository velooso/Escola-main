import styled from "styled-components";

export const ButtonGlobal = styled.button`
  width: ${({ size }) =>
    size === "large" ? "7rem" :
    size === "small" ? "5rem" :
    size === "xsmall" ? "1.5rem" :
    "7rem"};
  padding: ${({ size }) =>
    size === "large" ? "0.6rem 1rem" :
    size === "small" ? "0.5rem 1rem" :
    size === "xsmall" ? "0.2rem" :
    "0.75rem 1rem"};
  
  margin-top: 0.3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 6px;
  color: #f3f3f3;
  background-color: ${({ size }) => 
    size === "xsmall" ? "red" :
    "#1613e0ff"
  };
  box-shadow: 0 3px 4px transparente;
  font-size: ${({ size }) =>
    size === "large" ? "1rem" :
    size === "small" ? "0.8rem" :
    size === "xsmall" ? "0.5rem" :
    "0.8rem"};
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background-color: #1ece07ff;
    box-shadow-color: rgba(160, 158, 158, 0.9);
    color: #fefefe;
    curso: pointer;
  }
`;
