import { createContext, useState, useEffect } from "react";
import api, { login as loginApi } from "../api/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken){
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
    } 

    setLoading(false);
  }, []);


  const loginUser = async (role, cpf, password) => {
    try{
      const data = await loginApi(role, cpf, password);

      if(data?.success) {
        setUser(data.user);
        setToken(data.token);

        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);

        api.defaults.headers.common['Authorization'] = [`Bearer ${data.token}`]
        
        return { success: true, user: data.user };
      } 
     return {success: false, error: data?.error || 'Credenciais Inválidas'} 
    } catch(err) {
      return {success: false, error: 'Erro ao conectar ao servidor'}
    }
  };

  const logoutUser = () => {
    setUser(null);
    setToken(null)
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete api.defaults.headers.common['Authorization']
  };

  return (
    <AuthContext.Provider value={{ user, token, loginUser, logoutUser, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
