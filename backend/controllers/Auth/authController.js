const pool = require('../../db/pool')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET

async function login(req, res) {
  const { role, cpf, password } = req.body;
  
  try{
    let roleFront;

    switch (role) {
      case "admin":
        roleFront = "admin";
        break;
      case "student": 
        roleFront = "student";
        break;
      default:
        return res.status(400).json({ error: "Role invalido" })
    }

    const qry = `SELECT * FROM ${roleFront} WHERE cpf =? AND password =?`;
    const [result] = await pool.query(qry, [cpf, password])

    if(result.length === 0) {
      return res.status(404).json({ success: false, error: "Usuário não encontrado" });
    }
    
    const user = result[0]
    //token criado
    const token = jwt.sign({ 
      id: user.id, role}, 
      JWT_SECRET, { expiresIn: "2h" }
    )

    return res.json({ success: true, 
      user: { id: user.id, cpf: user.cpf, role},
     //token passado
      token
    });
  } catch (err) {
    console.log(err)
    return res.status(400).json({error: "Erro "})
  }
}

module.exports = { login }