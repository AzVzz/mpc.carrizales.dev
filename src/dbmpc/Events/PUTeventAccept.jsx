// src/dbmpc/Events/PUTeventAccept.jsx

export const PUTeventAccept = async (eventId, verifyClient) => {
    const url = `https://mpc.carrizales.dev/api/auth-events/events/${eventId}`;
    try {
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ verify_client: verifyClient })
        });
        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating verify_client:', error);
        throw error;
    }
};

export default PUTeventAccept;
