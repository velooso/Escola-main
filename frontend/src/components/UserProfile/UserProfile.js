import { useEffect, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { getUserDetails } from "../../api/api";
import { MdOutlineLogout } from "react-icons/md";
import styles from "./UserProfile.module.css"

function UserProfile () {
  const navigate = useNavigate();
  const {user, logoutUser} = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if(!user) return;

    async function fetchData() {
      setLoading(true);
      const data = await getUserDetails(user.id, user.role)
      setUserData(data);
      setLoading(false);
    }
    fetchData();
  }, [user]);

  const handleLogout = () => {
    logoutUser();
    localStorage.removeItem("user");
    navigate("/");
  }

  if(loading) return <p>Carregando...</p>;
  if(!userData) return <p>Usuario não encontrado</p>
  //img
  return (
    <div className={styles.user}>

      <div>
      <p className={styles.name}>{userData.nickName}</p>
      <p className={styles.role}>{userData.role}</p>
      </div>
      <button className={styles.logoutButton} onClick={handleLogout}><MdOutlineLogout /></button>
    </div>
  )
}

export default UserProfile;