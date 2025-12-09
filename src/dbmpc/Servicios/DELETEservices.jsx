// dbmpc/Servicios/DELETEservices.jsx
import { useState } from 'react';

const DELETEservices = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteService = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://mpc.carrizales.dev/api/services/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      return true; // Retornamos true si la eliminación fue exitosa
    } catch (err) {
      console.error('Error al eliminar el servicio:', err);
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { deleteService, loading, error };
};

export default DELETEservices;
