const jwt = require('jsonwebtoken')
require('dotenv').config()

const JWT_SECRET = process.env.JWT_SECRET;

function authenticator (req, res, next) {
  const authHearder = req.headers["authorization"]
  const token = authHearder && authHearder.split(" ")[1]

  if(!token) return res.status(401).json({ error: "Token não fornecido" })

  jwt.verify(token, JWT_SECRET, (err, result) => {

    if(err) return res.status(403).json({ error: "Token inválido ou inspirado" })

    req.user = user;
    next()
  })
}

function authorization (...rolesPermitidos) {
  return (req, res, next) => {
    if(!rolesPermitidos.includes(req.user.role)) {
      return res.status(403).json({ error: "Acesso negado" })
    }
    next()
  }
}

module.exports = { authenticator, authorization };