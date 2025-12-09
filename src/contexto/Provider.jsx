// src/contexto/Provider.jsx
import { useReducer } from "react";
import Context from "./Context";
import miReducer from "./miReducer";
import types from "./types";

const initialState = {
    logeado: false,
    usuario: null,
    rol: null,
    token: null,
};

const initializer = () => {
    const usuarioGuardado = localStorage.getItem('usuario');
    const rolGuardado = localStorage.getItem('rol');
    const tokenGuardado = localStorage.getItem('token');

    if (usuarioGuardado && tokenGuardado) {
        return {
            logeado: true,
            usuario: JSON.parse(usuarioGuardado),
            rol: rolGuardado,
            token: tokenGuardado
        };
    }
    return initialState;
};

const Provider = ({ children }) => {
    const [autentificacion, dispatch] = useReducer(miReducer, initialState, initializer);

    const logearse = (username, role_id, token, state, city, userId) => {
        console.log('Datos:', username, role_id, token, state, city, userId);
    
        let rol = 'cliente';
        if(role_id === 2) {
            rol = 'plomero';
        } else if (role_id === 3) {
            rol = 'admin';
        }
    
        // Crear el objeto usuario con las propiedades necesarias, incluyendo userId
        const usuarioData = { username, state, city, userId };
    
        const action = {
            type: types.login,
            payload: { usuario: usuarioData, rol, token }
        };
        dispatch(action);
    
        // Guardar en localStorage
        localStorage.setItem('usuario', JSON.stringify(usuarioData));
        localStorage.setItem('rol', rol);
        localStorage.setItem('token', token);
        localStorage.setItem('role_id', role_id);
        localStorage.setItem('userId', userId); 
    
        localStorage.removeItem('selectedServices');
    };

    const deslogearse = () => {
        const action = {
            type: types.logout
        };
        dispatch(action);
        localStorage.removeItem('usuario');
        localStorage.removeItem('rol');
        localStorage.removeItem('token');
        localStorage.removeItem('role_id');
        localStorage.removeItem('userId');
    };

    return (
        <Context.Provider value={{ ...autentificacion, logearse, deslogearse }}>
            {children}
        </Context.Provider>
    );
};

export default Provider;
