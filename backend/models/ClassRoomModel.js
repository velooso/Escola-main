const pool = require('../db/pool')

async function getAllClassesModel() {
  const qry = 'SELECT * FROM class ORDER BY name_class ASC'
  const [rows] = await pool.query(qry);
  console.log(rows)
  return rows;
}

async function getClassCountModel() {
  
}

async function getClassInfoByIdModel(id) {
  const qry = `SELECT * FROM class WHERE id=${id}`
  const [rows] = await pool.query(qry);
  return rows[0];
}

async function updateClassByIdModel(id, data) {
  const { name_class, year_class } = data;
  const qry = `UPDATE class SET name_class =?,  year_class=? WHERE id=?`

  const [result] = await pool.query(qry, [name_class, year_class, is_active, id])
   return {
    affectedRows: result.affectedRows
  };
}

async function hasStudentsModel(id) {
  const qry = 'SELECT COUNT(*) AS total FROM class_student WHERE id_class=?'
  const [rows] = await pool.query(qry,[id])
  return rows[0]
}

async function toggleClassStatusModel(id) {

  const qry = `UPDATE class SET is_active = IF(is_active = 1, 0, 1) WHERE id=?`
  const [result] = await pool.query(qry, [id]);

  return {
    affectedRows: result.affectedRows
  }
}

async function deleteClassModel(id) {
  const qry = `DELETE FROM class WHERE id = ?`
  const [result] = await pool.query(qry, [id]);
  return {
    affectedRows: result.affectedRows
  };
}

module.exports = { getAllClassesModel, getClassInfoByIdModel, updateClassByIdModel, toggleClassStatusModel, deleteClassModel }