import { useContext, useState, useEffect } from "react";
import Context from "../contexto/Context";
import { useNavigate } from "react-router-dom";
import InformacionGeneralPerfil from "../Components/InformacionGeneralPerfil";
import EditarCamposPlomero from "../Components/editarCamposPlomero";
import HistorialServiciosCompletados from "../Components/historialServiciosCompletados";
import GETuserSpecific from "../dbmpc/Usuarios/GETuserSpecific";
import "../styles/pages/Perfil.css";
import CambiarFotoPerfil from "./CambiarFotoPerfil";

const Perfil = () => {
  const { usuario, deslogearse, logeado, rol } = useContext(Context); // Obtenemos datos del contexto
  const navegacion = useNavigate();
  const { userData, setUserData, loading, error } = GETuserSpecific(); // Hook personalizado para datos del usuario
  const [vistaSeleccionada, setVistaSeleccionada] = useState("informacion");
  const [isPhotoExpanded, setIsPhotoExpanded] = useState(false);

  // Función para cerrar sesión
  const logout = () => {
    deslogearse();
    navegacion("/principal", { replace: true });
  };

  useEffect(() => {
    if (error === "Usuario no autenticado" || (!loading && !logeado)) {
      navegacion("/login", { replace: true });
    }
  }, [error, loading, logeado, navegacion]);

  // Mostrar loader mientras se cargan los datos
  if (loading) {
    return <p>Cargando...</p>;
  }

  // Mostrar mensaje de error si no se cargan los datos
  if (error) {
    return <p>Error al cargar el perfil: {error}</p>;
  }

  // Mostrar mensaje si no hay usuario logeado
  if (!userData) {
    return (
      <p>No has iniciado sesión. Por favor inicia sesión para ver tu perfil.</p>
    );
  }

  // Cambiar estado de expansión de la foto
  const togglePhotoExpansion = () => {
    setIsPhotoExpanded(!isPhotoExpanded);
  };

  // Verificar disponibilidad del plomero
  const disponible = userData?.plumber?.available;

  return (
    <div className="ContenedorPrincipal contenedor-perfil">
      <div className="perfil-wrapper">
        <div className="perfil-sidebar">
          <div className="profile-photo-container">
            <div className="photo-button">
              <img
                className="profile-photo"
                src={
                  userData.profile_picture
                    ? `https://mpc.carrizales.dev/${
                        userData.profile_picture
                      }?t=${new Date().getTime()}`
                    : "public/images/ImageUser.png"
                }
                alt={`Foto de perfil de ${userData.username}`}
                onClick={togglePhotoExpansion}
              />
              <CambiarFotoPerfil setUserData={setUserData} />
            </div>

            <h2>{userData.username}</h2>

            {(rol === 2 || rol === "plomero") && (
              <span
                className={`badge ${disponible ? "badge-yes" : "badge-no"}`}
              >
                {disponible ? "Disponible" : "No Disponible"}
              </span>
            )}
          </div>
          <div className="profile-buttons">
            <button onClick={() => setVistaSeleccionada("informacion")}>
              Perfil
            </button>
            <button onClick={() => setVistaSeleccionada("historial")}>
              Servicios
            </button>
            {rol === "plomero" && (
              <button onClick={() => setVistaSeleccionada("editar")}>
                Plomero
              </button>
            )}
            <button
              className="botonRojoOscuro"
              style={{ display: logeado ? "" : "none" }}
              onClick={logout}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
        <div className="perfil-content">
          {vistaSeleccionada === "informacion" && userData && (
            <InformacionGeneralPerfil
              userData={userData}
              setUserData={setUserData}
            />
          )}
          {vistaSeleccionada === "historial" && userData && (
            <HistorialServiciosCompletados userData={userData} />
          )}
          {vistaSeleccionada === "editar" && userData && (
            <EditarCamposPlomero userData={userData} />
          )}
        </div>
        {isPhotoExpanded && (
          <div className="profile-photo-overlay" onClick={togglePhotoExpansion}>
            <img
              className="profile-photo-expanded"
              src={`https://mpc.carrizales.dev/${userData.profile_picture}`}
              alt={`Foto de perfil ampliada de ${userData.username}`}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Perfil;
