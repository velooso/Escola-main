import { Main, NameH1, NameH3, PageWrapper, PortalTag, Type } from "./Home.styled";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";

import FormLogin from "../../Form/FormLogin";
import Message from "../../Message/MessagePopup";
import Footer from "../../layouts/Footer/Footer";

import SchoolIcon from '@mui/icons-material/School';
import GroupsIcon from '@mui/icons-material/Groups';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
import styles from './FloatingGif.module.css';


function Home() {
  
  const [role, setRole] = useState("");
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async ({role, cpf, password}) => {
      setLoading(true);
      const data = await loginUser(role, cpf, password);


      setTimeout(() => {
        if(!data.success) {
        setMessage(data.error || "CPF ou SENHA INCORRETOS");
        setShowPopup(true)
        setLoading(false)
        return;
      }

      const user = data.user;
      
      switch (user.role) {
        case "admin": navigate("/admin"); break;
        case "student": navigate("/student"); break;
        case "teacher": navigate("/teacher"); break;
        case "parent": navigate("/parent"); break;
        default: navigate("/"); break;
      }

      setLoading(false)
      }, 3000)
 
  }

  return (
    <PageWrapper>
      {showPopup && (
        <Message 
          text={message}
          duration={4000}
          onClose={() => setShowPopup(false)}
        />
      )}
      <Main>
        <div className={styles.content}>
          <SchoolIcon className={styles.floating} sx={{ fontSize: 80 }}/>
          <GroupsIcon className={styles.floating} sx={{ fontSize: 80 }}/>
          <CastForEducationIcon className={styles.floating} sx={{ fontSize: 80 }}/>
        </div>
        <Type>
        <PortalTag>PORTAL DIGITAL</PortalTag>
        <NameH3>Espaço Educacional</NameH3>
        <NameH1>GENTE CRESCENDO</NameH1>
        <label style={{display: "block", 
            fontWeight: 500, 
            fontSize: "0.9rem",
            color: "#989898",
            marginBottom: "1rem",
          }} 
          htmlFor="role"
        >
          Tipo de acesso:
        </label>
            <FormLogin 
              role={role}
              cpf={cpf} 
              password={password}
              onRoleChange={(e) => setRole(e.target.value)}
              onCPFChange={setCpf}
              onPasswordChange={(e) => setPassword(e.target.value)}
              onSubmit={handleSubmit}
              loading={loading}
            />
        </Type>
      <Footer />
      </Main>
    </PageWrapper>
  );
}

export default Home;
