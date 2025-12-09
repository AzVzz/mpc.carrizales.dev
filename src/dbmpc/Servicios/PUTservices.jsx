import { useState } from 'react';

const PUTservices = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Función para hacer la solicitud PUT
  const putService = async (serviceData, serviceId) => {
    setLoading(true);
    setError(null);

    const API_URL = `https://mpc.carrizales.dev/api/services/${serviceId}`;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(serviceData)
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json(); // Procesa la respuesta si es necesario
      return data; // Devuelve los datos recibidos

    } catch (err) {
      console.error('Error en la solicitud PUT:', err);
      setError(err.message);
      throw err; // Lanza el error para manejarlo en el componente que lo usa
    } finally {
      setLoading(false);
    }
  };

  return { putService, loading, error };
};

export default PUTservices;
