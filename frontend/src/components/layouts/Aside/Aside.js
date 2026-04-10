import { IoSchoolSharp } from "react-icons/io5";
import { AsideBar, List, Logo, Name1, Name2 } from "./Aside.styled"
import UserProfile from "../../UserProfile/UserProfile";

function Aside({children}) {

  return(
    <AsideBar>
      <div style={{flexGrow: 1 }}>
        <Logo>{<IoSchoolSharp size={30}/>}
          <Name1>Gente</Name1>
          <Name2>CRESCENDO</Name2>
        </Logo>
        <List>{children}</List>
      </div>
         <div style={{ padding: "1rem 0" }}>
        <UserProfile />
      </div>
    </AsideBar>
  )
}

export default Aside;