// src/dbmpc/PlumberRatings/GETplumberRating.jsx

export const GETplumberRating = async (plumberId, clientId, authEventId) => {
    const url = `https://mpc.carrizales.dev/api/plumber-ratings/${plumberId}/${clientId}/${authEventId}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 404) {
                // No hay calificación
                return null;
            } else {
                const errorData = await response.json();
                throw new Error(`Error: ${response.statusText} - ${errorData.message}`);
            }
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error al obtener la calificación:', error);
        throw error;
    }
};

export default GETplumberRating;
