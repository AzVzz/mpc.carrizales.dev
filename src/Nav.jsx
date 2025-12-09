import React, { useContext, useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate} from 'react-router-dom'
import './styles/components/Nav.css'
import Context from './contexto/Context';
import MenuIcon from './iconos/MenuIcon';
import HomeIcon from './iconos/HomeIcon';
import PhoneIcon from './iconos/PhoneIcon';
import InfoIcon from './iconos/InfoIcon';
import UserIcon from './iconos/UserIcon';

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { logeado, rol, deslogearse } = useContext(Context);
  const navegacion = useNavigate();

  //Cerrar el menú cuando la ubicación cambia
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Función para hacer scroll a una sección específica
  const scrollToSection = (sectionRef) => {
    if (sectionRef && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const logout = () => {
    deslogearse();
    navegacion('/principal', { replace: true });
  };

  return (
    <div className={`container ${isMenuOpen ? "menu-open" : ""}`}>
      <header className="header">
        <button className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <MenuIcon className="icon" />
        </button>

        <div className="header-actions">
          {/* Este overlay se usará en pantallas para escritorio */}
          {!logeado && (
            <div className="login-register header-login-register">
              <NavLink className="menu-item register" to="/register">
                Registrarse
              </NavLink>
              <p>/</p>
              <NavLink className="menu-item login" to="/login">
                Iniciar sesión
              </NavLink>
            </div>
          )}
          <NavLink to="/plomeros">
            <button className="navbar-button">Solicitar Plomero</button>
          </NavLink>
        </div>

        {/* Este overlay se usará solo en pantallas pequeñas */}
        <div
          className={`overlay ${isMenuOpen ? "visible" : ""}`}
          onClick={() => setIsMenuOpen(false)}
        ></div>
        {/* El menú estará siempre visible en pantallas grandes */}
        <div className={`side-menu ${isMenuOpen ? "visible" : ""}`}>
          <nav className="menu-nav">
            <img 
              className="header-isotipo--blanco" 
              src='/images/logos/LogoBlaco/Imagotipo_Blanco.png' 
              alt="Logo Blanco" 
            /> {/* Este logo se oculta en celulares */}
            <img 
              className="header-isotipo--azul" 
              src='/images/logos/LogoAzul/Imagotipo_Azul.png' 
              alt="Logo Azul" 
            /> {/* Este logo se ve en celulares */}
          
              
            <h1 className="menu-title">MiPlomeroCertificado APLOMEX</h1>
            <NavLink className="menu-item" to="/principal">
              <HomeIcon className="icon" />
              Principal
            </NavLink>
            <NavLink className="menu-item" to="/principal#nosotros">
              <InfoIcon className="icon" />
              Nosotros
            </NavLink>
            <NavLink className="menu-item" to="/principal#contacto">
              <PhoneIcon className="icon" />
              Contactanos
            </NavLink>
            {logeado && (
              <NavLink className="menu-item" to="/perfil">
                <UserIcon className="icon" />
                Perfil
              </NavLink>
            )}
            {rol === 'admin' && (
              <>
                <NavLink className="menu-item" to="/paneldeadministracion">
                  Panel de Administración
                </NavLink>
              </>
            )}
          </nav>
          {logeado ? (
            <div>
              <button 
                className="deslogearse"
                style={{ display: logeado ? "" : "none" }}
                onClick={logout}
                >
                  Cerrar sesión
                </button>
            </div>
          ) : (
            <div className="login-register side-login-register">
              <NavLink className="menu-item register" to="/register">
                Registrarse
              </NavLink>
              <p>/</p>
              <NavLink className="menu-item login" to="/login">
                Iniciar sesión
              </NavLink>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}