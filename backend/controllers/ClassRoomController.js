const { getAllClassesModel, getClassInfoByIdModel, updateClassByIdModel, deleteClassModel, toggleClassStatusModel } = require("../models/ClassRoomModel")

async function getAllClasses(req, res) {
  try {
    const classes = await getAllClassesModel();
    res.json(classes);
  } catch(err) {
    console.log(err);
    return res.status(500).json({ message: "Erro ao listar turmas" });
  }
}

async function getClassInfoById(req, res) {
  try{
    const { id }  = req.params;
    const result = await getClassInfoByIdModel(id);
    
    if(!result) {
      return res.status(404).json({ error: "Sala não econtrado" });
    }
    
    return res.status(200).json(result);

  } catch (err) {
      console.log(err)
      return res.status(500).json({ message: "erro ao buscar sala por id" })
  }
}

async function updateClass(req, res) {
  try{
    const { id } = req.params;
    const data = req.body;

    const turma =  await updateClassByIdModel(id, data);
    
    
    if(!turma || turma.length === 0 ) {
      return res.status(404).json({ error: 'Turma não encontrada' })
    }
    
    if (turma.affectedRows === 0) {
      return res.status(404).json({ error: "Turma não encontrada" });
    }

    return res.status(200).json({message: "Turma atualizada"})

  } catch (err) {
    console.log(err)
    return res.status(500).json({error: "Erro  ao atualizar turma"})
  }
}

async function toggleClassStatus(req, res) {
  try{
    const { id } = req.params;
   
    await toggleClassStatusModel(id)

    return res.status(200).json({ sucess: true })
  } catch (err) {
    return res.status(500).json({ sucess: false, message: err.message });
  }
}

async function deleteClass(req, res) {
  try{ 
    const { id } = req.params
    const result = await deleteClassModel(id);
      
      if (result.affectedRows === 0) {
        return res.status(404).json({
          error: 'Sala errada'
        });
      }

    return res.status(200).json({ sucess: true })
    
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Erro na exclusao" })
  }
}

module.exports = { getAllClasses, getClassInfoById, updateClass, toggleClassStatus, deleteClass }