import styled from "styled-components";


export const AsideBar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;

  width: 240px;
  height: 100vh;

  background-color: #2130a1ff;
  border-right: 1px solid #cac8c8ff;
  color: #fff;
  

  display: flex;
  flex-direction: column;
  padding: 2rem 1rem
`;

export const Logo = styled.span`
  width: 50px;
  height: 50px;
`;

export const Name1 = styled.h3`
  color: #efefef;
`;
export const Name2 = styled.h2`
  color: #facd04ff;
  margin-bottom: 2rem;
`;

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  width: 100%;
  flex-grow: 1;
  li {
    list-style: none;
    width: 100%;
    cursor: pointer;
    transition: all 0.5s ease;
  }
`;
