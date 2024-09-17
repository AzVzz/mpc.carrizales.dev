import { useContext, useEffect, useState } from "react";
import Context from "../contexto/Context";
import { NavLink, useNavigate } from "react-router-dom";

const Perfil = () => {
  const { usuario, deslogearse, logeado } = useContext(Context);
  const navegacion = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (usuario) {
      const url = `http://localhost:5000/api/auth/profile/${usuario}`;
      console.log('Fetching URL:', url);

      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error('Error en la respuesta del servidor');
          }
          return response.json();
        })
        .then(data => {
          setUserData(data.user);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error al obtener los datos del perfil: ', error);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [usuario]);

  const logout=()=>{
    deslogearse();
    navegacion('/principal', {replace:true})
  }

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (!userData) {
    return (
      <div className="ContenedorPrincipal">
        <h1>Inicia Sesión</h1>
        <NavLink to="/register">
          <button style={{display: logeado ? "none" : ""}} >Registrarse</button>
        </NavLink>

        <NavLink to="/login">
          <button>Iniciar sesión</button>
          <button className="botonRojoOscuro" style={{display: logeado ? "" : "none"}} onClick={logout}>Cerrar sesión</button>
        </NavLink>
      </div>
    );
  }

  return (
    <div className="ContenedorPrincipal">
      <h1>Hola {userData.username}</h1>
      <p>Teléfono: {userData.phone}</p>
      <p>Código Postal: {userData.postalCode}</p>
      <p>Colonia: {userData.placeName}</p>
      <p>Estado: {userData.state}</p>
      <p>Ciudad: {userData.city}</p>
      <button className="botonRojoOscuro" style={{display: logeado ? "" : "none"}} onClick={logout}>Cerrar sesión</button>
    </div>
  );
};

export default Perfil;
