import { useContext } from "react"
import Context from "../contexto/Context"
import Router2 from "./Router2"


const RutasPublicas = ({children}) => {
  const {logeado} = useContext(Context)
    return (logeado)
     /*Si es true*/ ? <Router2/>
     /*Si es false*/: children
}

export default RutasPublicas
