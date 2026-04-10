import { useEffect, useState } from "react";
import { fechTurmas, deleteTurma, toogleTurmaStatus } from "../../../../api/api.js";
import FormEditarTurma from '../../../Form/FormEditarTurma.js'

import Switch from "@mui/material/Switch";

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


function ListaTurmas() {

  const [turmas, setTurmas] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  //implementando
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedIdToDelete, setSelectedIdToDelete] =  useState(null);
  const [loadingToggle, setLoadingToggle] = useState(false);

  useEffect(() => {
      async function carregarTurmas() {

        setLoading(false)

        const data = await fechTurmas();

        if(data.error) {
          setError(data.error);
        } else {
          setTurmas(data);
        }
      }

      setLoading(true);
      carregarTurmas();
    }, []);

  const handleDelete = async (id) => { 
    try { 
      const response = await deleteTurma(id); 
      if (!response.success){ 
        console.log('nao deu certo') 
      } 
      setTurmas(prev => 
        prev.filter(turmas => turmas.id !==id)); 
        setError(null); 
      } catch (err) { 
        setError("Erro ao excluir turma"); 
      } 
    };
  const handleConfirmDelete = async () => {
    if (!selectedIdToDelete) return;
    await handleDelete(selectedIdToDelete);
    setOpenDelete(false);
    setSelectedIdToDelete(null);
  };

  const handleCancelDelete = () => {
    setOpenDelete(false);
    setSelectedIdToDelete(null);
  };
  const handleOpenEdit = (id) => {
    setSelectedId(id);
    setOpenEdit(true);
   };

  const handleCloseEdit = async () => {
    setOpenEdit(false);
    setSelectedId(null);
  }

  const reloadTurmas = async () => {
    const data = await fechTurmas();
    if(!data.error) {
      setTurmas(data);
    }
  }

  const handleToggleStatus = async (id) => {
    try{
      setLoadingToggle(true)
      await toogleTurmaStatus(id);
      reloadTurmas();
    } catch (err) { 
        setError(err.response?.data?.message || 'Não foi possível inativar');
      } 
      setLoadingToggle(false);
    }

  if(error) return <p style={{color: "red"}}>{error}</p>

    const columns = [
    { field: "name_class", headerName: "TURMA", width: 200 },
    { field: "year_class", headerName: "ANO", width: 200 },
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
    { field: "is_active", headerName: 'STATUS', width: 300,
      renderCell: (params) => (
        <Switch 
          checked={params.value === 1}
          disabled={loadingToggle}
          color="primary"
          onChange={() => handleToggleStatus(params.row.id)}
          
        />
      ), 
    },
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
        <h2>TURMAS</h2>
        <button className={styles.button}>Nova Turma <ImportContactsTwoToneIcon sx={{marginLeft: '10px', fontSize: "large"}}/></button>

      </div>
      <Paper sx={{  height: '100%',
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
              rows={turmas}
              columns={columns}
              loading={loading}
              showToolbar='true'
              getRowClassName={(params) =>
                params.row.is_active === 0 ? "row-inactive" : "row-active"
              }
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
                }, "& .row-inactive": {
                  color: "#8a8a8aff",
                },
                "& .row-active": {
                  color: "#000000",
                }}}
            />
        </Box>
      </Paper>
      
      <FormEditarTurma 
        open={openEdit}
        onClose={handleCloseEdit}
        id={selectedId}
        onUpdate={reloadTurmas}
      />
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


export default ListaTurmas;