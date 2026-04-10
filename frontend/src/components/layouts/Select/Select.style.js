import { IoBriefcase } from "react-icons/io5";
import styled from "styled-components";

export const SelectWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const Select = styled.select`
  width: 18rem;
  min-height: 20%;
  padding: 0.6rem;
  background-color: rgb(248, 248, 248);
  border: none;
  border-left: 3px solid transparent;
  box-shadow: 0 1px 5px rgba(179, 175, 175, 0.9);
  font-style: normal;
  font-weight: 400;
  font-size: 1rem;
  outline: none;
  border-radius: 10px;

  &:focus{
    border-left: 3px solid blue;
  }


  @media (max-width: 1024px) {
  }

  @media (max-width: 480px) {
    padding: 0.3rem;
  }
`;

export const Icon = styled(IoBriefcase)`
  font-size: 20px;
  color: #555;
`;