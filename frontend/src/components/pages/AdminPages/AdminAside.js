import { Outlet } from "react-router-dom";
import Aside from "../../layouts/Aside/Aside"
import { MenuLink } from "../../layouts/Aside/NavLink/MenuLink.styled.";

import SpaceDashboardTwoToneIcon from '@mui/icons-material/SpaceDashboardTwoTone';
import ClassTwoToneIcon from '@mui/icons-material/ClassTwoTone';
import PeopleOutlineTwoToneIcon from '@mui/icons-material/PeopleOutlineTwoTone';
import ImportContactsRoundedIcon from '@mui/icons-material/ImportContactsRounded';

function AdminAside() {
  return(
    <div style={{ display: "flex",minHeight:'100vh'}}>
        <Aside>
          <li><MenuLink to='/admin' end>
            <SpaceDashboardTwoToneIcon sx={{marginRight: '5px', fontSize: "medium"}}/> Dashboard
            </MenuLink>
          </li>

          <li><MenuLink to='/admin/turmas'>
             <ClassTwoToneIcon sx={{marginRight: '5px', fontSize: 'medium'}} /> Turmas  
          </MenuLink>
          </li>
          <li>
            <MenuLink to='/admin/alunos'>
             <PeopleOutlineTwoToneIcon sx={{marginRight: '5px', fontSize: 'medium'}} /> Lista de Alunos
            </MenuLink>
          </li>
          <li>
            <MenuLink to='/admin/disciplinas'>
              <ImportContactsRoundedIcon sx={{marginRight: '5px', fontSize: 'medium'}} /> Disciplinas
            </MenuLink>
          </li>
      </Aside>


      <main style={{
          marginLeft: "240px",
          flexGrow: 1,
          padding: "1.5rem",
          overflowY: 'auto',
          backgroundColor: 'rgba(253, 253, 253, 0.93)'
        }}>
        <Outlet />
      </main>
    </div>
  )
}

export default AdminAside;