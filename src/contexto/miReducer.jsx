import types from "./types";

const miReducer = (state , action) => {
    switch (action.type) {
        case types.login:
            return {
                ...state,
                logeado:true,
                usuario:action.payload.usuario,
                rol: action.payload.rol,
                token: action.payload.token,
            };

        case types.logout:
            return {
                ...state,
                logeado:false,
                usuario:null,
                rol: null,
                token: null
            };

        default:
            return state;
    }
}

export default miReducer