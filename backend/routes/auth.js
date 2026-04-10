const express = require("express")
const router = express.Router()
const { login } = require("../controllers/Auth/authController")
const { getAllClasses, getClassInfoById, updateClass, toggleClassStatus, deleteClass } = require("../controllers/ClassRoomController")
const { getUserDetails } = require("../controllers/UserController")
const { getAllStudents, getStudentInfoById, createStudent, countStudents, deleteStudent } = require("../controllers/StudentController")
const { getDisciplinas, deleteDisciplina } = require('../controllers/SubjectsController')

//vertificar rota
router.post('/login',login)
router.get('/turmas', getAllClasses)
router.get('/user', getUserDetails)

//TURMAS
router.get('/sala/:id', getClassInfoById)
router.put('/edit-class/:id', updateClass)
router.patch('/sala/:id/toggle', toggleClassStatus)
router.delete('/delete-class/:id', deleteClass)

//ALUNOS
router.get('/alunos', getAllStudents)
router.get('/aluno-info/:id', getStudentInfoById)
router.post('/cadastrar', createStudent)
router.delete('/delete-student/:id', deleteStudent)

//DISCIPLINAS
router.get('/disciplinas', getDisciplinas)
router.delete('/delete-disciplina/:id', deleteDisciplina)

router.get('/admin', countStudents)
module.exports = router;