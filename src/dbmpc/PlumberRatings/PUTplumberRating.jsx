// src/dbmpc/PlumberRatings/PUTplumberRating.jsx

export const PUTplumberRating = async (plumberId, clientId, authEventId, rating, feedback) => {
    const url = 'https://mpc.carrizales.dev/api/plumber-ratings'; // Asegúrate de que esta sea la URL correcta
    try {
        const response = await fetch(url, {
            method: 'POST', // Como la ruta es POST
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                plumberId,
                clientId,
                authEventId,
                rating,
                feedback
            })
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Error: ${response.statusText} - ${errorData.message}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error al enviar la calificación:', error);
        throw error;
    }
};

export default PUTplumberRating;
