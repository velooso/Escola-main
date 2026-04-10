async function registerUser(req, res) {
  //precisa reformular
   const { role, name, cpf, password} = req.body
  const qry = 'INSERT INTO login (role, name, cpf, password) VALUES(?, ?, ?, ?)'

  try {
    const hashedPassword = await bcrypt.hash(password, 10)
    const [ result ] = await pool.query(qry, [role, name, cpf, hashedPassword])

    const id_Usuario = result.insertId;

    if(role === "student"){
      //trocar no banco "id_usuario"
      await pool.query("INSERT INTO students (id_usuario, name) VALUES (?, ?)", [id_Usuario, name])
    }

    return res.status(201).json({message: "Parabens usuario cadastrado", id: result.insertId})

  } catch (error) {
     console.error("Erro ao gerar hash da senha:", err);
    return res.status(500).json({ error: "Erro interno do servidor" });
  }
}



module.exports = { registerUser }