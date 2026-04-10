import { Routes, Route } from "react-router-dom"


import Home from "../components/pages/Home/Home";

//ADMIN
import AdminAside from "../components/pages/AdminPages/AdminAside";
import AdminDash from "../components/pages/AdminPages/AdminDash";
import ListaTurmas from "../components/pages/AdminPages/Class/ListaTurmas";
import ListaAlunos from "../components/pages/AdminPages/Class/ListaAlunos";
import ListaDisciplinas from "../components/pages/AdminPages/Class/ListaDisciplinas";

//STUDENTS
import PageAluno from "../components/pages/StudentPages/PageAluno";
import ListaProfessores from "../components/pages/StudentPages/ListaProfessores";
import SalaAluno from "../components/pages/StudentPages/SalaAluno";
import ProtectedRoute from "./ProtectedRoutes";
import FormCadastroAluno from "../components/Form/FormCadastroAluno";

function App() {
  return (
      <Routes>
          <Route path="/" element={ <Home /> } />

          <Route path="/admin" 
            element={
              <ProtectedRoute allowRoles={['admin']}>
                <AdminAside />
              </ProtectedRoute>
          }>
            <Route index element={<AdminDash />}/>
            <Route path="cadastrar" element={ <FormCadastroAluno />}/>
            <Route path="turmas" element={ <ListaTurmas /> } />
            <Route path="alunos" element={ <ListaAlunos /> } />
            <Route path="disciplinas" element={ <ListaDisciplinas /> }/>
          </Route>

          <Route path="/student" 
            element={ 
              <ProtectedRoute allowRoles={['student']}>
                <PageAluno/>
              </ProtectedRoute>
            }>
            <Route path="professores" element={ <ListaProfessores /> } />
            <Route path="turmas" element={ <SalaAluno />}/>
          
          </Route>
      </Routes>
  );
}

export default App;
