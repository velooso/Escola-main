const pool = require("../db/pool")

async function getStudentsModel() {
  const qry = `SELECT s.id, s.fullName, s.matricula, s.age,c.name_class AS class 
                FROM student s JOIN class_student cs ON cs.id_student = s.id 
                JOIN class c ON c.id = cs.id_class`
  const [rows] = await pool.query(qry);
  return rows;
}

async function getStudentInfoByIdModel (id) {
  const qry = 'SELECT age FROM student WHERE id=?';
  const [rows] = await pool.query(qry, [id]);
  return rows.length ? rows[0] : null; 
}

async function getStudentsCountModel() {
  const qry = 'SELECT COUNT(*) AS total_students FROM student';
  const [rows] = await pool.query(qry)
  console.log(rows)
  return rows[0].total_students;
}

async function createStudentDataModel(studentData) {
  const {
    fullName,
    matricula,
    nickName,
    birthDate,
    age,
    rg,
    cpf,
    nationality,
    birthPlace,
    email,
    password,
    phone,
    cep,
    neighborhood,
    complement,
    number,
    parent1,
    parent2,
    class_id
  } = studentData;

  const qry = `
   INSERT INTO student (
      fullName, matricula, nickName, birthDate, age, rg, cpf, nationality, birthPlace,
      email, password, phone, cep, neighborhood, complement, number, parent1, parent2, class_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
  
  const values = [
    fullName,
    matricula,
    nickName,
    birthDate,
    age,
    rg,
    cpf,
    nationality,
    birthPlace,
    email,
    password,
    phone,
    cep,
    neighborhood,
    complement,
    number,
    parent1,
    parent2,
    class_id
  ];

  const [result] = await pool.query(qry, values);
  const studentId = result.insertId;

  if(class_id) {
    const qryRelation = `
      INSERT INTO class_student (id_student, id_class)
      VALUES (?, ?)
    `;

    await pool.query(qryRelation, [ studentId, class_id ])
  }

  return {id: studentId}

}

async function deleteStudentModel(id) {
  const qry = 'DELETE FROM student WHERE id=?'
  const [result] = await pool.query(qry, [id])
   return {
    affectedRows: result.affectedRows
  };
}

module.exports = { getStudentsModel, getStudentInfoByIdModel, createStudentDataModel, getStudentsCountModel, deleteStudentModel }