import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createAdmin } from "../../../api/api"

import CreateForm from "../../Form/CreateForm"

function CreateStudent() {

  const navigate = useNavigate()


  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    try{
      const data = await createAdmin(name, email, password)
      console.log("Criado", data)
      navigate("/")
    } catch(err) {
      console.log("Deu errado")
    }
  }


  return(
    <CreateForm 
      name={name}
      email={email}
      password={password}
      onNameChange={(e) => setName(e.target.value)}
      onEmailChange={(e) => setEmail(e.target.value)}
      onPasswordChange={(e) => setPassword(e.target.value)}
      onSubmit={handleSubmit}
    />
  )
}

export default CreateStudent;