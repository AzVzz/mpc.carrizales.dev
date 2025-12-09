// GETservices.jsx
const GETservices = async () => {
  const API_URL = 'https://mpc.carrizales.dev/api/services';
  const publicToken = localStorage.getItem('publicToken');
  console.log('token '. publicToken);

  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${publicToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return { services: data, error: null };
  } catch (err) {
    console.error('Error al obtener los servicios:', err);
    return { services: [], error: err.message };
  }
};

export default GETservices;