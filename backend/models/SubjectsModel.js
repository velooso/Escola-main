const pool = require('../db/pool');

async function getDisciplinasModel() {
    const qry = 'SELECT * FROM subjects';
    const [rows] = await pool.query(qry);
    return rows;
}

async function deleteDisciplinaModel(id) {
    const qry = "DELETE FROM subjects WHERE id=?"
    const [result] = await pool.query(qry, [id]);
     return {
    affectedRows: result.affectedRows
  };
}


module.exports = { getDisciplinasModel, deleteDisciplinaModel };