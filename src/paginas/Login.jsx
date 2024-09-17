import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Context from '../contexto/Context';
import Notificaciones from "../Components/Notificaciones";
import '../styles/pages/login.css';

const Login = () => {
  const { logeado, logearse } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    if (logeado) {
      navigate('./principal', { replace: true });
    }
  }, [logeado, navigate]);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      setMessage('emptyFields');
      return;
    }
  
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });
  
      const data = await response.json();
  
      if (response.ok) {
        logearse(data.username, data.rol);
        setMessage('success');
        navigate('./principal', { replace: true });
      } else {
        setMessage('incorrectCredentials');
      }
    } catch (error) {
      console.error('Error en el inicio de sesión:', error);
      setMessage('error');
    }
  }
  
  const resetPassword = () => {
    console.log('Funciona');
  };

  return (
    <div className="ContenedorPrincipal">
      <div className='PantallasSesion'>
        <div className='formulario--register--login'>
                      
          <h1 className='formulario__titulo' >Iniciar sesión</h1>
          
          <label className="label"> {/* Usuario */}
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder=" "
              className="input" 
            />
            <span className="texto_label">Usuario</span>
          </label>
          
          <label className="label"> {/* Contraseña */}
            <input 
              type={showPassword ? "text" : "password"} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder=" "
              className="input"
            />
            <span className="texto_label">Contraseña</span>
          </label>

          <div className="formulario__opcionespassword"> {/* Mostrar Contraseña / Contraseña Olvidada*/}
            <label>
              <input 
                type='checkbox'
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)} 
              />
              <p>Mostrar contraseña</p>
            </label>
            <p onClick={resetPassword}>¿Contraseña olvidada?</p>
          </div>
                      
          <button className="iniciarSesion--Registrarse" onClick={handleLogin}>Iniciar sesión</button>
        </div>
      </div>
      <Notificaciones message={message} setMessage={setMessage} />
    </div>
  );
}

export default Login;
