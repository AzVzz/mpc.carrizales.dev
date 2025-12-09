import { useState } from 'react';

const POSTservices = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Función para hacer la solicitud
  const postService = async (serviceData, method = 'POST', url = 'https://mpc.carrizales.dev/api/services') => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(url, {
        method,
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
      console.error('Error en la solicitud:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { postService, loading, error };
};

export default POSTservices;
