// src/dbmpc/Usuarios/GETuser.jsx

const getUserById = async (id) => {
  try {
    const response = await fetch(`https://mpc.carrizales.dev/api/users/usuario/${id}`);
    if (!response.ok) {
      throw new Error(`Error al obtener el usuario con ID ${id}: ${response.statusText}`);
    }
    const data = await response.json();
    return data; // Retorna los datos del usuario
  } catch (err) {
    console.error(err);
    throw err; // Lanza el error para manejarlo en el componente que llame a esta función
  }
};

export default getUserById;