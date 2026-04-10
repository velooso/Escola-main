const pool = require('../db/pool')
const bcrypt = require('bcrypt')

async function registerUserModel(adminData) {
  const { role, name, cpf, password } = adminData
  const hashPassword = bcrypt.hash(password, 10)
  const qry = `INSERT INTO admin (role, name, cpf, password) VALUES (?, ?, ?, ?)`;

  const values = [ role,name,cpf, hashPassword ];

  const [result] = await pool.query(qry, values)
  return { id: result.insertId, ...adminData }
}

module.exports = { registerUserModel }