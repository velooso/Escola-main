import Aside from "../../layouts/Aside/Aside";
import { MenuLink } from "../../layouts/Aside/NavLink/MenuLink.styled.";
import { Outlet } from "react-router-dom";

function StudentPage () {
  return(
    <div style={{display: 'flex'}}>
      <Aside>
        <li>
          <MenuLink to='/student/classes'>
            Aulas
          </MenuLink>
        </li>
        <li>
          <MenuLink to='/student/teachers'>
            Professores
          </MenuLink>
        </li>
        <li>
          <MenuLink to='/student/exams'>
            Notas
          </MenuLink>
        </li>
      </Aside>
      <main>
        <Outlet />
      </main>
    </div>
  )

}

export default StudentPage