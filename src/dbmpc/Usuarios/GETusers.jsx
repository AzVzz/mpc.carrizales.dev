import { useState, useEffect } from 'react';

const GETusers = () => {
  const [clients, setClients] = useState([]);
  const [plumbers, setPlumbers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // URL de la API
  const API_URL = 'https://mpc.carrizales.dev/api/users';

  useEffect(() => {
    // Función asíncrona para obtener y procesar los datos
    const fetchUsers = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        // Arrays temporales para separar clientes y plomeros
        const tempClients = [];
        const tempPlumbers = [];

        data.forEach(user => {
          if (user.role_id === 2) {
            // Es plomero
            tempPlumbers.push(user);
          } else {
            // Es cliente u otro tipo de usuario
            tempClients.push(user);
          }
        });

        // Actualizar los estados
        setClients(tempClients);
        setPlumbers(tempPlumbers);
      } catch (err) {
        console.error('Error al obtener los usuarios:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { clients, plumbers, loading, error };
};

export default GETusers;
