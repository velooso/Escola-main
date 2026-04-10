import {
  Stack,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";


import SaveIcon from "@mui/icons-material/Save";
import styles from './FormCadastroAluno.module.css'
import { useState } from "react";
import { createDisciplna } from "../../api/api";

function FormCadastroDisciplina({ open, onClose, onSuccess }) {

  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name_class: '',
    year_class: null,
    is_active: true
  });

  const handleSubmit = async function (e) {
    e.preventDefault();
    setLoading(true);

    const form = await createDisciplna(formData);

    if (!form) {
      alert("Erro ao salvar");
      setLoading(false);
      return;
    }

    setLoading(false);
    if (onSuccess) onSuccess();
    if (onClose) onClose();
  };

  const handleChange = function (e) {
    const name = e.target.name;
    const value = e.target.value;

    setFormData(function (prev) {
      return {
        ...prev,
        [name]: name === "class_id"
          ? value ? parseInt(value) : null
          : value
      };
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle className={styles.title}>
        Cadastro Disciplina
      </DialogTitle>

      <DialogContent dividers>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Nome da Disciplina"
              name="name_subject"
              fullWidth
              onChange={handleChange}
              required
            />
          </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={onClose}
          color="error"
          variant="outlined"
        >
          Cancelar
        </Button>

        <Button
          type="submit"
          variant="contained"
          endIcon={<SaveIcon />}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Salvando..." : "Salvar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default FormCadastroDisciplina;
