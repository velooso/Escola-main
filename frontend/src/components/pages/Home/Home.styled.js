import styled from "styled-components"

export const PageWrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(
    135deg,
    #1e40af 0%,
    #6366f1 100%
  );
  overflow: hidden;
`;

export const PortalTag = styled.span`
  font-size: 0.75rem;
  letter-spacing: 2px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 0.5rem;
`;


export const Main = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;

  background: linear-gradient(
    135deg,
    #1e40af 0%,
    #6366f1 100%
  );

  padding: 2rem;

  @media (max-width: 1024px) {
    flex-direction: column;
    padding: 2rem;
    justify-content: space-between;
  }

  @media (max-width: 480px) {
    padding: 1rem;
  }
`
export const Type = styled.div`
  width: 32rem;
  max-width: 100%;
  padding: 2.5rem 2rem;


  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(8px);

  display: flex;
  flex-direction: column;
  align-items: center;

  border-radius: 1.5rem;

  box-shadow: 
    0 10px 30px rgba(0, 0, 0, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);

  transition: transform 0.3s ease, box-shadow 0.3s ease;


  @media (max-width: 480px) {
    padding: 2rem 1.5rem;
  }
`;


export const NameH1 = styled.h1`
  color: #1e40af;
  font-size: 1.8rem;
  font-weight: 800;
  text-align: center;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;

  @media (max-width: 480px) {
    font-size: 1.5rem;
  }
`

export const NameH3 = styled.h3`
  color: #374151;
  font-size: 1rem;
  font-weight: 400;
  text-align: center;
  max-width: 90%;

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;



