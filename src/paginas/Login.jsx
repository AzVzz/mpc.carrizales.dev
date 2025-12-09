// componentes/Login.jsx

import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Context from '../contexto/Context';
import Notificaciones from "../Components/Notificaciones";
import '../styles/pages/login.css'

const Login = () => {
    const { logeado, logearse } = useContext(Context);
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (logeado) {
            navigate('./principal', { replace: true });
        }
    }, [logeado, navigate]);

    const handleLogin = async () => {
        if (!username || !password) {
            setMessage('emptyFields');
            return;
        }
    
        try {
            const response = await fetch('https://mpc.carrizales.dev/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
    
            if (response.ok) {
                const data = await response.json();
                console.log('Datos de respuesta:', data);
    
                const { username: user, role_id, token } = data;
    
                // Obtener el perfil del usuario para obtener el id, state y city
                const profileResponse = await fetch(`https://mpc.carrizales.dev/api/auth/profile/${user}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
    
                if (profileResponse.ok) {
                    const profileData = await profileResponse.json();
                    const { id: userId, direction: { state, city } } = profileData.user;
    
                    // Guardar los datos iniciales en el contexto, incluyendo el userId
                    logearse(user, role_id, token, state, city, userId); // Pasamos el userId al contexto
    
                    setMessage('success');
                    navigate('/', { replace: true });
                } else {
                    setMessage('success');
                    navigate('/', { replace: true });
                }
            } else {
                setMessage('incorrectCredentials');
            }
        } catch (error) {
            console.error('Error en el inicio de sesión:', error);
            setMessage('error');
        }
    };

    return (
        <div className="ContenedorPrincipal">
            <div className='PantallasSesion'>
                <div className='formulario--register--login'>
                    <h1 className='formulario__titulo'>Iniciar sesión</h1>
                    <label className="label">
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder=" "
                            className="input"
                        />
                        <span className="texto_label">Usuario</span>
                    </label>

                    <label className="label">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder=" "
                            className="input"
                        />
                        <span className="texto_label">Contraseña</span>
                        <button
                            style={{ width: "auto"}}
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="toggle-password"
                        >
                            {showPassword ? "Ocultar Contraseña" : "Ver Contraseña"}
                        </button>
                    </label>

                    <button className="iniciarSesion--Registrarse" onClick={handleLogin}>Iniciar sesión</button>

                    

                    <span>¿No tienes cuenta? <span onClick={() => navigate("/register")} style={{ cursor: "pointer", color: "blue", textDecoration: "none", paddingTop: "10px", display: "inline-block" }}>Regístrate</span></span>

                    <br/>
                </div>
            </div>
            <Notificaciones message={message} setMessage={setMessage} />
        </div>
    );
};

export default Login;
