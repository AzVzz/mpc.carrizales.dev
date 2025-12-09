import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import Context from "../contexto/Context";
import Principal from "../paginas/Principal";
import Plomeros from "../paginas/Plomeros";
import Perfil from "../paginas/Perfil";
import Error404 from "../paginas/Error404";
import Informacion from "../paginas/Informacion";
import DataCRUD from "../paginas/paginasAdmin/DataCRUD";
import RequestVerificationCode from "../paginas/RequestVerificationCode";
import VerifyCode from "../paginas/VerifyCode";

const Router2 = () => {

  const {rol} = useContext(Context);

  return (
    <>
    <Routes>
        <Route path="/" element={<Navigate to="principal"/>}/>
        <Route path='principal' element={<Principal/>}/>
        <Route path='perfil' element={<Perfil/>}/>
        <Route path='plomeros' element={<Plomeros/>}/>
        {rol === 'admin' && (
          <Route path='paneldeadministracion' element={<DataCRUD/>}/>
        )}
        <Route path='info/:nombre' element={<Informacion/>}/>
        <Route path='reset-contraseña' element={<RequestVerificationCode/>}/>
        <Route path='verificar-codigo' element={<VerifyCode/>}/>
        <Route path='*' element={<Error404/>}/>
    </Routes>

    </>
  )
}

export default Router2