const { getUser } = require("../models/UserModel")

async function getUserDetails(req, res) {
  const { id, role } = req.query;

  try{
    const result = await getUser(id, role);

    if(result.length === 0) {
      return res.status(404).json({ error: "Usuario não econtrado" });
    }
    
    return res.status(200).json(result[0]);

  } catch(error) {
    console.error("Erro ao buscar o usuário:", error.message);
    return res.status(500).json({ error: "Erro ao buscar o usuário" });
  }
}

module.exports = { getUserDetails }