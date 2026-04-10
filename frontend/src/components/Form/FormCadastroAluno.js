import {
  Box,
  Stack,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";


import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { ptBR } from "date-fns/locale";


import Message from "../Message/MessagePopup"
import SaveIcon from "@mui/icons-material/Save";
import styles from './FormCadastroAluno.module.css'
import { useEffect, useState } from "react";
import { createStudent, fechTurmas } from "../../api/api";



function FormCadastroAluno({ open, onClose, onSuccess, onSubmit }) {
  const [showMessage, setShowMessage] = useState(false);
  const [cpfDisplay, setCpfDisplay] = useState("")
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [classes, setClasses] = useState([]);


  const [formData, setFormData] = useState({
    fullName: "",
    matricula: null,
    nickName: "",
    birthDate: "",
    age: "",
    rg: "",
    cpf: "",
    nationality: "",
    birthPlace: "",
    email: "",
    phone: "",
    neighborhood: "",
    cep: "",
    complement: "",
    number: "",
    parent1: "",
    parent2: "",
    class_id: null
  });

  const handleCpf = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 11) value = value.slice(0, 11);

    setFormData(prev => ({
      ...prev,
      cpf: value
    }));

    let formatted = value
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    setCpfDisplay(formatted);
  };


   const isCPfValid = (cpf) => {
    cpf = cpf.replace(/[^\d]+/g, "");
    if( cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

    let soma = 0;
    for( let i = 0; i < 9; i++) soma += parseInt(cpf[i]) * (10 - i);
    let resto =  11 - (soma % 11);
    if(resto >= 10) resto = 0;
    if(resto !== parseInt(cpf[9])) return false;

    soma = 0;
    for(let i = 0; i < 10; i++) soma += parseInt(cpf[i])  * (11 - i);
    resto = 11 - (soma % 11);
    if(resto >= 10) resto = 0;
    if(resto !== parseInt(cpf[10])) return false;
    
    return true;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const cpfLimpo = formData.cpf;

    if (cpfLimpo.length !== 11) {
      setMessage("CPF deve conter 11 dígitos");
      setShowMessage(true);
      setLoading(false);
      return;
    }

    if (!isCPfValid(cpfLimpo)) {
      setMessage("CPF inválido");
      setShowMessage(true);
      setLoading(false);
      return;
    }

    const form = await createStudent(formData);

    if (!form) {
      alert("Erro ao salvar");
      setLoading(false);
      return;
    }

    setLoading(false);
    if (onSuccess) onSuccess();
    if (onClose) onClose();

    onSubmit({ form, cpf: cpfLimpo });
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

  useEffect( () => {
    async function selecionarTurma() {
      const data = await fechTurmas();
      if (!data || data.error) return;

      const turmasAtivas = data.filter(turma => turma.is_active === 1);
      setClasses(turmasAtivas);
    }
    selecionarTurma();
  }, []);

  return (
  <>
    {showMessage && (
        <Message 
          text={message}
          duration={4000}
          onClose={() => setShowMessage(false)}
        />
      )}
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle className={styles.title}>
        Cadastro Estudantil
      </DialogTitle>
      
      <DialogContent dividers>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <p className={styles.subtitle}>Dados do Estudante</p>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={2}>
            <TextField
              label="Matricula"
              name="matricula"
              fullWidth
              onChange={handleChange}
              required
            />
            <TextField
              label="Nome Completo"
              name="fullName"
              fullWidth
              onChange={handleChange}
              required
            />

            <TextField
              label="Apelido"
              name="nickName"
              fullWidth
              onChange={handleChange}
              required
            />

            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              adapterLocale={ptBR}
            >
              <DatePicker
                label="Data de Nascimento"
                onChange={function (newValue) {
                  handleChange({
                    target: { name: "birthDate", 
                              value: newValue ? 
                              newValue.format("YYYY-MM-DD") :
                              null
                            }
                  });
                }}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </LocalizationProvider>
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={2}>
            <TextField label="Idade" name="age" onChange={handleChange} />
            <TextField label="RG" name="rg" fullWidth onChange={handleChange} />
            <TextField label="CPF" name="cpf" fullWidth value={cpfDisplay} onChange={handleCpf} />
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={2}>
            <FormControl fullWidth>
              <InputLabel id="class-label">Turma</InputLabel>
              <Select
                labelId="class-label"
                name="class_id"
                value={formData.class_id || ""}
                label="Turma"
                onChange={handleChange}
              >
                <MenuItem value="">
                  <em>Selecione uma turma</em>
                </MenuItem>

                {classes.map( c => {
                  return (
                    <MenuItem key={c.id} value={c.id}>
                      {c.name_class}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>

            <TextField
              label="Nacionalidade"
              name="nationality"
              fullWidth
              onChange={handleChange}
            />

            <TextField
              label="Naturalidade"
              name="birthPlace"
              fullWidth
              onChange={handleChange}
            />
          </Stack>

          <p className={styles.subtitle}>Responsável</p>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Pai ou responsável"
              name="parent1"
              fullWidth
              onChange={handleChange}
              required
            />
            <TextField
              label="Pai ou responsável"
              name="parent2"
              fullWidth
              onChange={handleChange}
            />
          </Stack>
        </Box>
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
  </>
  );
}

export default FormCadastroAluno;
