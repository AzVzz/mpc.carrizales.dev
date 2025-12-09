import { useEffect } from "react";

const Notificaciones = ({ message, setMessage }) => {

    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                setMessage(null);
            }, 3500); // Oculta después de 4 segundos

            return () => clearTimeout(timer);
        }
    }, [message, setMessage]);

    return (
        <>
            {/* Mensaje de éxito */}
            <div className={`RegistroExitoso ${message === 'success' ? 'show' : 'hide'}`}>
                <p>Registrado exitosamente</p>
            </div>

            {/* Mensaje de error al registrar */}
            <div className={`RegistroFallido ${message === 'fail' ? 'show' : 'hide'}`}>
                <p>Error al registrar</p>
            </div>

            {/* Login sucess */}
            <div className={`RegistroExitoso ${message === 'loginSuccess' ? 'show' : 'hide'}`}>
                <p>Inicio de sesión exitoso</p>
            </div>

            {/* Mensaje de error */}
            <div className={`RegistroFallido ${message === 'error' ? 'show' : 'hide'}`}>
                <p>Campos faltantes por rellenar</p>
            </div>

            {/* Mensaje de credenciales incorrectas */}
            <div className={`RegistroFallido ${message === 'incorrectCredentials' ? 'show' : 'hide'}`}>
                <p>Credenciales incorrectas</p>
            </div>

            {/* Mensaje de credenciales incorrectas */}
            <div className={`RegistroFallido ${message === 'emptyFields' ? 'show' : 'hide'}`}>
                <p>Rellena los campos</p>
            </div>

            {/* Mensaje de usuario repetido */}
            <div className={`RegistroUsuarioExistente ${message === 'userExist' ? 'show' : 'hide'}`}>
                <p>Usuario existente</p>
            </div>

            {/* Mensaje de usuario repetido */}
            <div className={`RegistroUsuarioExistente ${message === 'duplicate' ? 'show' : 'hide'}`}>
                <p>Servicio existente</p>
            </div>
            
            {/* Mensaje de teléfono repetido */}
            <div className={`RegistroFallido ${message === 'phoneExist' ? 'show' : 'hide'}`}>
                <p>Número de teléfono existente en otra cuenta</p>
            </div>

            {/* Mensaje de teléfono repetido */}
            <div className={`RegistroFallido ${message === 'passwordTooShort' ? 'show' : 'hide'}`}>
                <p>La contraseña es corta</p>
            </div>

            {/* Mensaje de código enviado */}
            <div className={`CodigoIncorrecto ${message === 'verificationCode' ? 'show' : 'hide'}`}>
                <p>Se ha enviado un código a su teléfono</p>
            </div>

            {/* Mensaje de código incorrecto */}
            <div className={`CodigoIncorrecto ${message === 'wrongCode' ? 'show' : 'hide'}`}>
                <p>Código Incorrecto</p>
            </div>

            
        </>
    );
};

export default Notificaciones;
