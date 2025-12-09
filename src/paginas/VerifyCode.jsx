import { useState } from "react";

const VerifyCode = () => {
    const [verificationCode, setVerificationCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleVerifyAndReset = async () => {
        try {
            const response = await fetch('https://mpc.carrizales.dev/api/verify-code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ verificationCode, newPassword }),
            });

            if (response.ok) {
                setMessage('Contraseña actualizada exitosamente.');
            } else {
                setMessage('El código es incorrecto o expiró.');
            }
        } catch (error) {
            console.error('Error al verificar el código:', error);
            setMessage('Hubo un error. Inténtalo de nuevo.');
        }
    };

    return (
        <div>
            <h1>Verificar código y restablecer contraseña</h1>
            <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="Código de verificación"
            />
            <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Nueva contraseña"
            />
            <button onClick={handleVerifyAndReset}>Restablecer contraseña</button>
            {message && <p>{message}</p>}
        </div>
    );
};

export default VerifyCode;
