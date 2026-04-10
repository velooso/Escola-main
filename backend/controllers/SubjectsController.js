const { getDisciplinasModel, deleteDisciplinaModel } = require('../models/SubjectsModel')

async function getDisciplinas(req, res) {
    try{
        const disciplinas = await getDisciplinasModel();
        res.json(disciplinas);
    } catch (err) {
        return res.status(500).json( { message: 'Erro ao listar disciplinas' } )
    }
}

async function deleteDisciplina(req, res) {
    try{
        const { id } = req.params.id;
        const result = await deleteDisciplinaModel(id);

        if(result.affectedRows === 0) {
            return res.status(404).json({
          error: 'Not found'
        });
        } 
    
        return res.status(200).json({ sucess: true });

    } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Erro na execução da query" })
  }
}

module.exports = { getDisciplinas, deleteDisciplina }