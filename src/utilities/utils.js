// utilities/utils.js
import axios from 'axios';

export const sendVerificationCode = async (phone, code) => {
    try {
        const response = await axios.post('https://mpc.carrizales.dev/api/send-code', {
            phone,
            code
        });
        return response.data.success;
    } catch (error) {
        console.error('Error al enviar el código de verificación:', error);
        return false;
    }
};