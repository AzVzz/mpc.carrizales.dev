// src/dbmpc/Events/GETevent.jsx
export const GETevent = async (userId) => {
    const url = `https://mpc.carrizales.dev/api/auth-events/events/${userId}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };
  
  export default GETevent;