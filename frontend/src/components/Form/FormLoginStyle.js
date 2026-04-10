import styled from "styled-components";

export const FormLoginStyle = styled.form`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  gap: 1rem;
  width: 20rem;

  @media (max-width: 1024px) {
    width: 100%;
    flex-direction: column;
    padding: 1rem;
    justify-content: center;

  }


  @media (max-width: 480px) {
    padding: 1rem;
  }
`;

