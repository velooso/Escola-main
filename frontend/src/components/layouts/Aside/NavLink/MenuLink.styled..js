import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const MenuLink = styled(NavLink)`
  display: flex;
  align-items: center;
  width: 100%;
  height: 20px;
  margin-top: 15px;
  padding-left: 10px;
  text-decoration: none;
  border-left: 3px solid transparent;
  color: #bdbabaff;
  font-weight: 400;
  font-size: 15px;

  &:hover {
    color: rgba(255, 248, 248, 1);
  }
    &.active {
    color: #ffffffff;
    border-left: 2px solid #b6b2b2ff;
    font-weight: 500;
  }
`;