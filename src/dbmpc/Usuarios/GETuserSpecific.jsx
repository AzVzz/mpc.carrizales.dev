// dbmpc/Usuarios/GETuserSpecific.js
import { useState, useEffect, useContext } from 'react';
import Context from '../../contexto/Context';

const GETuserSpecific = () => {
    const { usuario, token } = useContext(Context);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const username = usuario?.username;
    
  useEffect(() => {
    if (!username || !token) {
      setError('Usuario no autenticado.');
      setLoading(false);
      return;
    }

    const fetchUserData = async () => {
      try {
        const response = await fetch(`https://mpc.carrizales.dev/api/users/${username}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        setUserData(data);
      } catch (err) {
        console.error('Error al obtener los datos del usuario:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [username, token]);

  return { userData, setUserData, loading, error };
  
};

export default GETuserSpecific;
