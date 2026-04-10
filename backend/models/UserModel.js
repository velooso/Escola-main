const pool = require("../db/pool")

async function getUser(id, role) {
  
  let table;
  switch(role) {
    case "admin":
      table = "admin";
      break;
    case "student":
      table = "student"
      break;
    default: 
      return;
    }
  
    const qry = `SELECT * FROM ${table} WHERE id=?`;
    const [rows] = await pool.query(qry, [id]);
    return rows;
}

module.exports = { getUser }