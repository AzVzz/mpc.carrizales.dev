import React, { useContext, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import './styles/components/Nav.css'
import Context from './contexto/Context';

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const {rol} = useContext(Context);

  //Cerrar el menú cuando la ubicación cambia
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location])

  return (
    <div className={`container ${isMenuOpen ? "menu-open" : ""}`}>
      <header className="header">
            {/* Este botón estará oculto en pantallas grandes */}
            <button className="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <MenuIcon className="icon" />
            </button>
            <div className="header-actions">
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
              <NavLink className="menu-item" to="/principal">
                <HomeIcon className="icon" />
                Principal
              </NavLink>
              <NavLink className="menu-item" to="/acerca">
                <InfoIcon className="icon" />
                Nosotros
              </NavLink>
              <NavLink className="menu-item" to="/contactanos">
                <PhoneIcon className="icon" />
                Contactanos
              </NavLink>
              <NavLink className="menu-item" to="/perfil">
                <UserIcon className="icon" />
                Perfil
              </NavLink>
              {rol === 'admin' && (
                <>
                  <NavLink className="menu-item" to="/paneldeadministracion">
                    Panel de Administración
                  </NavLink>
                </>
              )}
            </nav>
        </div>
      </header>
    </div>
  )

  function MenuIcon(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="4" x2="20" y1="12" y2="12" />
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="4" x2="20" y1="18" y2="18" />
      </svg>
    )
  }

  function HomeIcon(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    )
  }

  function PhoneIcon(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92V21a2 2 0 0 1-2.18 2A19.88 19.88 0 0 1 2 5.18 2 2 0 0 1 4 3h4.09a2 2 0 0 1 2 1.72 13.44 13.44 0 0 0 .64 2.81 2 2 0 0 1-.45 2l-2.18 2.18a16 16 0 0 0 6.6 6.6l2.18-2.18a2 2 0 0 1 2-.45 13.44 13.44 0 0 0 2.81.64A2 2 0 0 1 22 16.92z" />
      </svg>
    );
  }

  function InfoIcon(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    );
  }
  
  function UserIcon(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    );
  }
}