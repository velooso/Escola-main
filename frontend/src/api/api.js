import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" }
})

export default api;

export async function login(role, cpf, password) {
  try {
    const response = await api.post("/login", {role, cpf, password})
    return response.data
  } catch (error) {
      console.error("Erro de conexão", error);
      return;
  }
}

export async function createAdmin(name, email, password) {
  try {
    const response = await api.post("/admin/create", {name, email, password})
    return response.data
  } catch (error) {
    if(error.response && error.response.data) {
      return error.response.data
    }
    return {error: 'Erro ao cadastrar no front'}
  }
}

export async function getUserDetails(id, role) {
  try{
    const response = await api.get("/user", { params: { id, role }})
    return response.data;
  } catch( error) {
    return {error: "Erro ao buscar usuario"}
  }
}

export async function teacherList(id) {
  try{
    const response = await api.get("/teachers", {params: {id}})
    return response.data;
  } catch (err) {
    return { error: "Erro ao carregar lista" }
  }
}


//ADMIN - ESTUDANTES
export async function getAlunos() {
  try{
    const response = await api.get('/alunos')
    return response.data;
  } catch(err) {
    return {err: "Erro ao listar alunos"}
  }
}

export async function getAlunoInfo(id) {
  try{
    const response = await api.get(`/aluno-info/${id}`);
    return response.data;
  } catch (error) {
    return { error: "Erro ao carregar informações" }
  }
}

//ADMIN - ESTUDANTES
export async function createStudent(data) {
  try{
    const response = await api.post('/cadastrar', data)
    return response.data
  } catch (err) {
    return {err: "Erro ao cadastrar"}
  }
}

//ADMIN - TURMAS
export async function fechTurmas() {
  try{
    const response = await api.get("/turmas")
    return response.data;
  } catch (err) {
    return { error: "Erro ao listar turmas" }
  }
}

//ADMIN - TURMAS
export async function getTurmaInfo(id) {
  try{
    const response = await api.get(`/sala/${id}`)
    return response.data
  } catch (err) {
    return {err: 'Erro ao resgatar dados'}
  }
}

//ADMIN - TURMAS
export async function updateTurmaInfo(id, data) {
  try{
    const response = await api.put(`/edit-class/${id}`, data)
    return response.data;
  } catch(err) {
    return {error: 'Erro ao salvar'}
  }
}

export async function toogleTurmaStatus(id) {
  try{
    const response = await api.patch(`/sala/${id}/toggle`, {})
    return response.data;
  } catch(err) {
    return {error: 'Erro ao mudar status no front'}
  }
}

//ADMIN - TURMAS
export async function deleteTurma(id) {
  try {
    const response = await api.delete(`/delete-class/${id}`)
    return response.data;
  } catch (err) {
    return { error: 'Erro ao exlcuir turma' }
  }
}

//ADMIN - ESTUDANTES
export async function countStudents(data) {
  try{
    const response = await api.get('/admin', data)
    return response.data;
  } catch (err) {
    return {error: 'Erro lá pro back'}
  }
}

//ADMIN - ESTUDANTES

export async function deleteStudent(id) {
  try{
    const response = await api.delete(`/delete-student/${id}`);
    return response.data;
  } catch (err) {
    return { error: 'Erro no back' }
  }
}


//ADMIN - DISCIPLINAS

export async function createDisciplna(data) {
  try{
    const response = await api.get('/disciplina/create', data);
    return response.data;
  } catch (err) {
    return { err: 'Erro ao criar no front' }
  }
}

export async function  fetchDisciplinas() {
  try{
    const response = await api.get('/disciplinas');
    return response.data;
  } catch (err) {
     return { erro: 'Erro ao carregar disciplinas'};
  }
}

//ADMIN - DISCIPLINAS

export async function deleteDisciplina(id) {
  try{
    const response = await api.delete(`/delete-disciplina/${id}`);
    return response.data;
  } catch (err) {
    return { error: 'Erro no front' }
  }
}