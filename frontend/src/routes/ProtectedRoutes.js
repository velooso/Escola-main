import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


function ProtectedRoute({ children, allowRoles= [] }) {
  const {user, loading} = useContext(AuthContext);

  if(loading) return null;
  console.log("ProtectedRoute:", { user, allowRoles });
  
  if(!user)  return <Navigate to="/" replace/>
  
  if(!allowRoles.includes(user.role)) return <Navigate to="/" replace/>

  return children;
};

export default ProtectedRoute;