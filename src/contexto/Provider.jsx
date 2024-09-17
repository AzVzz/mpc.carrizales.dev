import { useEffect, useReducer } from "react"
import Context from "./Context"
import miReducer from "./miReducer";
import types from "./types";

const initialState = {
    logeado: false,
    usuario: null,
    rol: null,
}


const Provider = ({ children }) => {

    const [autentificacion, dispatch]= useReducer(miReducer, initialState);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuario');
        const rolGuardado = localStorage.getItem('rol');

        if (usuarioGuardado && rolGuardado) {
            dispatch({
                type: types.login,
                payload: {
                    usuario: JSON.parse(usuarioGuardado),
                    rol: rolGuardado
                }
            });
        }
    }, []);

    const logearse = (user, rol) => {
        const rolesValidos = ['admin', 'plomero', 'cliente'];
        const rolFinal = rolesValidos.includes(rol) ? rol : 'cliente';
        const action = {
            type:types.login,
            payload: { usuario: user, rol: rolFinal },
        };
        dispatch(action);

        localStorage.setItem('usuario', JSON.stringify(user));
        localStorage.setItem('rol', rol);
    }

    const deslogearse = (user, rol) => {
        const action = {
            type:types.logout,
        }
        dispatch(action)

        localStorage.removeItem('usuario', JSON.stringify(user));
        localStorage.removeItem('rol', rol);
    }

  return (
    <Context.Provider value={{
        ...autentificacion, 
        logearse, 
        deslogearse,
        }}>
        {children}
    </Context.Provider>
  )
}

export default Provider