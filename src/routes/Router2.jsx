import { Routes, Route, Navigate } from "react-router-dom"
import Principal from "../paginas/Principal"
import Plomeros from "../paginas/Plomeros"
import Perfil from "../paginas/Perfil"
import Contactanos from "../paginas/Contactanos"
import Acerca from "../paginas/Acerca"
import Error404 from "../paginas/Error404"
import Informacion from "../paginas/Informacion"
import Context from "../contexto/Context"
import { useContext } from "react"
import DataCRUD from "../paginas/paginasAdmin/DataCRUD"



const Router2 = () => {

  const {rol} = useContext(Context);

  return (
    <>
    <Routes>
        <Route path="/*" element={<Navigate to="principal"/>}/>
        <Route path='principal' element={<Principal/>}/>
        <Route path='acerca' element={<Acerca/>}/>
        <Route path='contactanos' element={<Contactanos/>}/>
        <Route path='perfil' element={<Perfil/>}/>
        <Route path='plomeros' element={<Plomeros/>}/>
        {rol === 'admin' && (
          <>
          <Route path='paneldeadministracion' element={<DataCRUD/>}/>
          </>
        )}
        <Route path='info/:nombre' element={<Informacion/>}/>
        <Route path='/*' element={<Error404/>}/>
    </Routes>

    </>
  )
}

export default Router2