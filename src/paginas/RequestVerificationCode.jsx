import { useState } from "react";
// import { sendVerificationCode } from "../utilities/utils";
import { useNavigate } from 'react-router-dom';

const RequestVerificationCode = () => {
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleRequestCode = async () => {
        const verificationCode = Math.floor(100000 + Math.random() * 900000); // Código de 6 dígitos.

        //const success = await sendVerificationCode(phone, verificationCode);

        console.log("Código de verificación generado:", verificationCode);
        setMessage("Código generado. Revisa la consola para verlo.");

        navigate('/verificar-codigo');
        /*
        if (success) {
            setMessage("Código enviado correctamente. Por favor, revisa tu teléfono.");
            // Podrías guardar el código temporalmente en el estado o redirigir a la página de verificación.
        } else {
            setMessage("Hubo un error al enviar el código. Inténtalo de nuevo.");
        }
        */
    };

    console.assert("Código de verificación:", phone);

    return (
        <div>
            <h1>Restablecer contraseña</h1>
            <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Número de teléfono"
            />
            <button onClick={handleRequestCode}>Enviar código</button>
            {message && <p>{message}</p>}
        </div>
    );
};

export default RequestVerificationCode;
