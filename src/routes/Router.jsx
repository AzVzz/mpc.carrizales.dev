import { Routes, Route } from "react-router-dom"
import Login from "../paginas/Login"
import Register from "../paginas/Register"
import Router2 from "./Router2"
import Nav from "../Nav"
//import RutasPrivadas from "./RutasPrivadas"
//import RutasPublicas from "./RutasPublicas"

const Router = () => {
  return (
    <>
    <Nav/>
    <Routes>
        <Route path='/login' element={<Login />}/>
        <Route path='/register' element={<Register />}/>
        <Route path='/*' element={<Router2 />}/>
    </Routes>
    
    </>
  )
}

export default Router