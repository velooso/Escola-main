import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  TextField,
  CircularProgress,
  Box,
} from "@mui/material";


function AlunoDetalhes({ open, onClose, aluno, loading }) {

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Detalhes do Aluno</DialogTitle>
      <DialogContent>
        {
          aluno &&(
            <TextField disabled/>
          )
        }
      </DialogContent>
    </Dialog>
  );
}

export default AlunoDetalhes;
