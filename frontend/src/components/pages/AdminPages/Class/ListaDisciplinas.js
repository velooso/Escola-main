import { useEffect, useState } from "react";
import { fetchDisciplinas, deleteDisciplina } from "../../../../api/api.js";
import FormCadastroDisciplina from '../../../Form/FormCadastroDisciplina.js'


import ImportContactsTwoToneIcon from '@mui/icons-material/ImportContactsTwoTone';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import styles from "./Lista.module.css";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";


function ListaDisciplinas () {
  const [disciplinas, setDisciplinas] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  //implementando
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedIdToDelete, setSelectedIdToDelete] =  useState(null);

  const carregarDisciplinas = async () => {
    try{
      setLoading(true)
      const data = await fetchDisciplinas();
      setDisciplinas(data);
      return;
    } catch (error) {
      setError('Erro ao carregar disciplina')
    }  finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDisciplinas();
}, []);

  const handleDelete = async (id) => { 
    try { 
      await deleteDisciplina(id); 

      setDisciplinas(prev => 
        prev.filter(disciplinas => disciplinas.id !==id)); 

        setError(null); 
      
      } catch (err) { 
        setError("Erro ao excluir disciplina"); 
      }
  };

  const handleConfirmDelete = async () => {
  
    if (!selectedIdToDelete) return;
  
    try{
      await handleDelete(selectedIdToDelete);
      setOpenDelete(false);
    }  catch (error) {
      setError('Erro ao deletar')
    } finally {
      setSelectedIdToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setOpenDelete(false);
    setSelectedIdToDelete(null);
  };

  const handleClickOpen = () => {
    setOpenEdit(true);
    carregarDisciplinas();
  }

  const handleOpenEdit = (id) => {
    setSelectedId(id);
    setOpenEdit(true);
   };

  const handleCloseEdit = async () => {
    setOpenEdit(false);
    setSelectedId(null);
  }

  const reloadDiscplinas = async () => {
    try{
      const data = await fetchDisciplinas();
      setDisciplinas(data);
    } catch (error) {
        setError('Updload incompleto')
    }
  }

  if(error) return <p style={{color: "red"}}>{error}</p>

    const columns = [
    { field: 'name_subject', headerName: "NOME DISCIPLINA", width: 200 },
    { 
      field: 'actions',
      headerName:'AÇÕES',
      width: 300,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <Box  
          sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 1,}}
          >
          <Tooltip title='Editar'>
            <Button 
              variant='contained'
              color='success'
              size='small'
              onClick={() => { 
                handleOpenEdit(params.row.id);
                setOpenEdit(true);
              }}
            >
              <EditIcon fontSize="small" />
            </Button> 
          </Tooltip>
          <Tooltip title="Excluir">
          <Button 
            variant='contained'
            color='error'
            size='small'
             onClick={() => { 
                setSelectedIdToDelete(params.row.id);
                setOpenDelete(true);
              }}
          >
            <DeleteIcon fontSize="small" />
          </Button>  
        </Tooltip>
      </Box>    
  )},
];

  const paginationModel = { page: 0, pageSize: 5 };


  return(
    <div style={{display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center',
      alignContent: 'center',
    }}
    >
      <div className={styles.header}>
        <h2>DISCIPLINAS</h2>
        <button onClick={handleClickOpen} className={styles.button}>Cadastrar Disciplina <ImportContactsTwoToneIcon sx={{marginLeft: '10px', fontSize: "large"}}/></button>
      </div>
      <Paper sx={{  
          height: '100%',
          width: '100%',
          margin: 'auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          }}>
          <Box sx={{ width: '100%', height: '100%' }}>
            <DataGrid
              disableColumnResize
              disableColumnFilter
              disableRowSelectionOnClick
              disableRowSelectionExcludeModel
              rows={disciplinas}
              columns={columns}
              loading={loading}
              showToolbar='true'
              slotProps={{
                loadingOverlay: {
                  variant: 'skeleton',
                  noRowsVariant: 'skeleton',
                }
              }}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10]}
              sx={{ borderRadius: "5px" , width: '100%',
                  "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
                  outline: "none",
                  },
                  "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
                    outline: "none",
                }}}
         />
        </Box>
      
      <FormCadastroDisciplina
        open={openEdit}
        onClose={handleCloseEdit}
        id={selectedId}
        onUpdate={reloadDiscplinas}
      />
      </Paper>

      <Dialog 
      open={openDelete}
      onClose={handleCancelDelete}>

        <DialogTitle>
          Confirmar Exclusão
        </DialogTitle>
        
        <DialogContent>
          Tem certeza que deseja excluir?
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCancelDelete}>
            Cancelar
          </Button>

          <Button onClick={handleConfirmDelete}>
            Excluir
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default ListaDisciplinas;