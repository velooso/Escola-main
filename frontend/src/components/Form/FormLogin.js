import {  useState } from "react"
import { IoPerson,  IoEye, IoEyeOff } from "react-icons/io5";
import CircularProgress from "@mui/material/CircularProgress";

import Button from "../Button/Button"
import Input from "../Input/Input"
import Message from "../Message/MessagePopup"
import { FormLoginStyle } from "./FormLoginStyle";
import SelectOption from "../layouts/Select/Select";



function FormLogin({ role, cpf, password, onRoleChange, onCPFChange, onPasswordChange, onSubmit, loading }) {
  
  const [cpfDisplay, setCpfDisplay] = useState("")
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleCpf = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if(value.length > 11) value = value.slice(0, 11);

    onCPFChange(value);

    let formatted = value.replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    setCpfDisplay(formatted);
  }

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if(cpf.length > 11) {
      setMessage("Tamanho Inváluido");
      setShowMessage(true);
      return;
    }
    if(!isCPfValid(cpf)) {
      setMessage("CPF inválido");
      setShowMessage(true);
      return;
    }

    onSubmit({ role, cpf, password });
  }

  return(
    <>
      {showMessage && (
        <Message 
          text={message}
          duration={4000}
          onClose={() => setShowMessage(false)}
        />
      )}
      
      <FormLoginStyle onSubmit={handleSubmit}>
          <SelectOption 
          name={role}
          value={role}
          onChange={onRoleChange}
          >
          <option value="">Selecione</option>
          <option value="admin">Administrador</option>
          <option value="teacher">Professor</option>
          <option value="student">Aluno</option>
          <option value="parent">Responsável</option>
          </SelectOption>
        <Input 
        icon={<IoPerson />}
        type="text"
        name={cpf}
        placeholder="Digite seu CPF"
        value={cpfDisplay}
        onChange={handleCpf}
        disabled={loading}
        required
        /> 

        <Input 
          icon={
          showPassword ? (
            <IoEye style={{cursor: "pointer"}} onClick={() => setShowPassword(false)} />
          ) : (
            <IoEyeOff style={{cursor: "pointer"}} onClick={() => setShowPassword(true)}/>
          )
        }
          type={showPassword ? "text" : "password"}
          name={password}
          value={password}
          placeholder="Senha"
          onChange={onPasswordChange}
          disabled={loading}
          required
        />
        <Button type="submit" size="large">
          {loading ? (
            <CircularProgress size={24} color="inherit"/>
          ) : (
            "Acessar"
          )}
        </Button>
      </FormLoginStyle>
    </>
    
  )
}

export default FormLogin