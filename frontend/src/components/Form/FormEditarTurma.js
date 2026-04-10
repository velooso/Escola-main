import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { getTurmaInfo, updateTurmaInfo } from "../../api/api";

function FormEditarTurma({open, onClose, id, onUpdate}) {
  const [turma, setTurma] =  useState({ name_class: "", year_class: ""})

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTurma((prev) => ({...prev, [name]: value}))
  }

  useEffect(() => {
    if(open && id) {
        async function carregarTurma() {
          const data = await getTurmaInfo(id);
          console.log('Turma:', data)

          if(!data.err) {
            setTurma(data);
          }
      }

      carregarTurma();
    }
  }, [open, id])

  async function handleSave() {
    const response = await updateTurmaInfo(id, turma);

    if(!response.err) {
      onUpdate();
      onClose();
    } else {
      alert('Erro ao atualizar turma')
    }
  }

  return(
    <Dialog style={{ width: '28%', left: '35%' }} open={open} onClose={onClose}>
      <DialogTitle style={{ 
        display: 'flex', 
        alignContent: 'center', 
        justifyContent: 'center',
        }}
        >Editar Turma
      </DialogTitle>

      <DialogContent>
        <TextField
          label='Serie'
          name="name_class"
          value={turma.name_class}
          onChange={handleChange}
          fullWidth
          margin="dense"
        />
        <TextField
          label='Ano'
          name="year_class"
          value={turma.year_class}
          onChange={handleChange}
          fullWidth
          margin="dense"
        />
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSave}>Salvar</Button>
      </DialogActions>
    </Dialog>
  )
}

export default FormEditarTurma;