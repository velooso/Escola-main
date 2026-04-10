const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const pool = require('./db/pool')
const app = express()
const authRoutes = require("./routes/auth")

require('dotenv').config()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())
//rotas
app.use("/api",authRoutes)

const PORT = process.env.APP_PORT || 8000


app.listen(PORT, () => {
  console.log(`Rodando na porta ${PORT}`)
})