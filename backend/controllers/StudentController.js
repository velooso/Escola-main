const { getStudentsModel, getStudentInfoByIdModel, createStudentDataModel, getStudentsCountModel, deleteStudentModel } = require('../models/StudentModel')

async function getAllStudents(req, res) {
  try{
    const students = await getStudentsModel();
    res.json(students);
  } catch(error) {
    console.log(error);
    return res.status(500).json({ message: "Erro ao listar estudantes" });
  }
}

async function getStudentInfoById(req, res) {
  try{
    const { id } = req.params;
    const infoStudentId = await getStudentInfoByIdModel(id);
    
    return res.status(200).json({infoStudentId});
  } catch(error) {
    return res.status(500).json({error: error})
  }
}

async function createStudent(req, res) {
  try{
    const studentData = req.body;

    if (!studentData.fullName) {
      return res.status(400).json({ error: "Campos obrigatórios não preenchidos", studentData });
    }

    const newStudent = await createStudentDataModel(studentData);
     res.status(201).json({
      message: "Aluno cadastrado com sucesso!",
      student: newStudent
    });

  } catch (err) {
    console.log(err)
    res.status(500).json({ error: "Erro ao cadastrar aluno" });
  }
}

async function countStudents(req, res) {
  try{
    const allStudents = await getStudentsCountModel();
    return res.status(200).json({ total: allStudents});
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Erro na contagem" })
  }
}

async function deleteStudent(req, res) {
  try {
    const { id } = req.params;
    const result = await deleteStudentModel(id);

     if (result.affectedRows === 0) {
      return res.status(404).json({
        error: 'Aluno não encontrado'
      });
    }

    return res.status(200).json({ sucess: true })
    
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Erro na exclusao" })
  }
}

module.exports = { getAllStudents, getStudentInfoById, createStudent, countStudents, deleteStudent }