import { useEffect, useState } from "react";
import { getAlunos, deleteStudent, getAlunoInfo } from "../../../../api/api";

import Paper from '@mui/material/Paper';
import { DataGrid } from '@mui/x-data-grid';

import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import PersonAddAltTwoToneIcon from '@mui/icons-material/PersonAddAltTwoTone';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import styles from "./Lista.module.css";
import FormCadastroAluno from "../../../Form/FormCadastroAluno";
import AlunoDetalhes from "../../../Form/AlunoDetalhes";

function StudentList() {

  const [alunos, setAlunos] = useState([]);
  const [alunoInfo, setAlunoInfo] = useState(null);
  const [openDetalhes, setOpenDetalhes] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);


  const carregarAlunos = async () => {
   try{
     setLoading(true);
     const data = await getAlunos();
     if(data?.error) {
       setError(data.error);
     } else {
       setAlunos(data);
    } 
    } finally {
        setLoading(false);
      }
  }

  useEffect(() => {
    carregarAlunos();
  }, [])

  const carregarInfoAluno = async (id) => {
    try{
      setLoading(true);
      const data = await getAlunoInfo(id);

      if(data?.error){
        setError(data.error)
      }
      setAlunoInfo(data);
      setError(null);
    } catch (error) {
  }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    try{
      const response = await deleteStudent(id);
      
      if (!response.success){
        console.log('nao deu certo')
      }

      setAlunos(prev => 
      prev.filter(student => student.id !==id)
     );

      setError(null);

    } catch (err) {
      console.log(err);
      setError('Erro ao deletar aluno.')
    }
  };

  const handleEdit = (id) => {
    alert('teste');
  }
  
   const handleVerInformacoes = async (id) => {
    carregarInfoAluno(id);
    setOpenDetalhes(true);
  };

  const handleClickOpen = () => {
    setOpen(true);
    carregarAlunos();
  };

  const handleClose = () => {
    setOpen(false);
    carregarAlunos();
  };

 
  if(error) return <p style={{color: "red"}}>{error}</p>

    const columns = [
    { field: "fullName", headerName: "NOME", width: 300 },
    { field: "matricula", headerName: "MATRICULA", width: 200,},
    { field: "age", headerName: "IDADE", width: 100},
    { field: "class_", headerName: "TURMA", width: 200,},
    { 
      field: 'actions',
      headerName:'AÇÕES',
      width: 300,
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
            <Tooltip title="Ver">
              <Button
                variant="contained"
                size="small"
                onClick={() => handleVerInformacoes(params.row.id)}
              >
                <VisibilityIcon fontSize="small"/>
              </Button>
            </Tooltip>

            <Tooltip title='Editar'>
              <Button 
                variant='contained'
                color='success'
                size='small'
                onClick={() => handleEdit(params.row.id)}
                >
                <EditIcon fontSize="small" />
              </Button> 
            </Tooltip>
              <Tooltip title="Excluir">
            <Button 
              variant='contained'
              color='error'
              size='small'
              onClick={() => handleDelete(params.row.id)}
            >
              <DeleteIcon fontSize="small"/>
            </Button>  
          </Tooltip>
        </Box>
      )
    },
  ];

  const paginationModel = { page: 0, pageSize: 5 };

  return(
    <div style={{display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center',
      alignContent: 'center'
      }}
      >
      <div className={styles.header}>
        <h2>ALUNOS</h2>
        <button onClick={handleClickOpen} 
          className={styles.button}>
            <PersonAddAltTwoToneIcon sx={{marginRight: '10px', fontSize: "large"}}/>
             Novo Aluno 
        </button>
      </div>
      <Paper sx={{  height: '100%',
          width: '100%',
          margin: 'auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          mt: 1, }}>
            <Box sx={{ width: '100%', height: '100%' }}>
            <DataGrid 
              disableColumnResize
              disableColumnFilter
              disableRowSelectionOnClick
              disableRowSelectionExcludeModel
              rows={alunos}
              columns={columns}
              loading={loading}
              showToolbar='true'
              slotProps={{
                loadingOverlay: {
                  variant: 'skeleton',
                  noRowsVariant: 'skeleton',
                },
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
        </Paper>
        <FormCadastroAluno 
          open={open}
          onClose={handleClose}
        />
        <AlunoDetalhes 
          open={openDetalhes}
          onClose={() => setOpenDetalhes(false)}
          aluno={carregarInfoAluno}
          loading={loading}
        />
    </div>
  );
}

export default StudentList;