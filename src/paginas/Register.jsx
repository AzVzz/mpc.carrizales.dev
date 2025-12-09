import { useState, useContext, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../contexto/Context";
import Notificaciones from "../Components/Notificaciones";
import { sendVerificationCode } from '../utilities/utils';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [places, setPlaces] = useState([]);
    const [placeName, setPlaceName] = useState('');
    const [state, setState] = useState('');
    const [city, setCity] = useState('');
    const [message, setMessage] = useState(null);
    const [showVerificationBox, setShowVerificationBox] = useState(false); // Estado para mostrar la caja de verificación
    const [verificationCodeInput, setVerificationCodeInput] = useState(''); // Estado para el código de verificación ingresado por el usuario
    const [generatedVerificationCode, setGeneratedVerificationCode] = useState(''); // Código generado
    const navigate = useNavigate();
    const debounceTimeoutRef = useRef(null); // Para manejar el debounce en el código postal
    const { logeado, usuario, token, logearse } = useContext(Context);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (usuario && token) {
            navigate('/perfil', { replace: true });
        }
    }, [usuario, token, navigate]);

    // Función para manejar el cambio de código postal y obtener datos de ubicación
    const handlePostalCodeChange = (e) => {
        const value = e.target.value;
        setPostalCode(value);

        if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);

        debounceTimeoutRef.current = setTimeout(() => {
            fetchLocationData(value)
        }, 500);
    };

    // Función para buscar datos de ubicación basados en el código postal
    const fetchLocationData = async (postalCode) => {
        try {
            const apikey = "ccf371c0-55a2-11ef-bf8f-abba38f078b9";
            const response = await fetch(`https://app.zipcodebase.com/api/v1/search?apikey=${apikey}&codes=${postalCode}&country=MX`);

            if (response.status === 429) {
                console.error('Límite de solicitudes excedido. Inténtalo más tarde.');
                setMessage('error');
                return;
            }

            const data = await response.json();

            if (data.results[postalCode] && data.results[postalCode].length > 0) {
                const locationInfo = data.results[postalCode][0];
                setPlaces(data.results[postalCode]);
                setState(locationInfo.state);
                setCity(locationInfo.province);
            } else {
                setPlaces([]);
                setState('');
                setCity('');
            }

        } catch (error) {
            console.error('Error para encontrar ubicación: ', error);
            setPlaces([]);
            setState('');
            setCity('');
        }
    };

    const handleRegister = async () => {
        if (username && password && phone && postalCode && placeName && state && city) {
            if (password.length < 8) {
                setMessage('passwordTooShort');
                return;
            }

            // Generar código de verificación y enviarlo al teléfono
            setMessage('verificationCode');
            const verificationCode = Math.floor(100000 + Math.random() * 900000); // Generar código de 6 dígitos
            setGeneratedVerificationCode(verificationCode); // Guardar el código generado
            const smsSent = await sendVerificationCode(phone, verificationCode); // Simular o enviar el código por SMS

            if (smsSent) {
                setShowVerificationBox(true); // Mostrar la caja de verificación
                document.body.classList.add('modal-open');
            } else {
                setMessage('error');
            }
        } else {
            setMessage('error');
        }
    };

    const handleVerification = async () => {
        if (verificationCodeInput === generatedVerificationCode.toString()) {
            const newUser = {
                username,
                password,
                phone,
                postalCode,
                placeName,
                state,
                city
            };

            try {
                const response = await fetch('https://mpc.carrizales.dev/api/auth/register-cliente', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newUser)
                });

                const data = await response.json(); // Obtener detalles de la respuesta

                if (response.status === 201) {
                    // Después de registrar, loguearse automáticamente
                    const loginResponse = await fetch('https://mpc.carrizales.dev/api/auth/login', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ username, password })
                    });

                    if (loginResponse.ok) {
                        const loginData = await loginResponse.json();
                        const { username: user, role_id, token } = loginData;

                        // Guardar los datos iniciales en el contexto
                        logearse(user, role_id, token, state, city); // Incluir state y city

                        setMessage('success');
                        setShowVerificationBox(false);
                        document.body.classList.remove('modal-open');
                        navigate('/principal', { replace: true });
                    } else {
                        setMessage('error');
                    }
                } else {
                    console.log(data);
                    setMessage('error');
                }
            } catch (error) {
                console.error('Error en el registro:', error);
                setMessage('error');
            }
        } else {
            setMessage('wrongCode');
        }
    };

    const closeVerificationBox = () => {
        setShowVerificationBox(false);
        document.body.classList.remove('modal-open'); // Desbloquear el fondo
    };

    return (
        <div className="ContenedorPrincipal">
            <div className='PantallasSesion'>
                <div className="formulario--register--login">
                    <h1 className='formulario__titulo'>Registrarse</h1>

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

                    

                    <label className="label">
                        <input
                            type="number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder=" "
                            className="input"
                        />
                        <span className="texto_label">Teléfono</span>
                    </label>

                    <label className="label">
                        <input
                            type="text"
                            value={postalCode}
                            onChange={handlePostalCodeChange}
                            placeholder=" "
                            className="input"
                        />
                        <span className="texto_label">Código Postal</span>
                    </label>

                    <label className="label">
                        <input
                            type="text"
                            value={state}
                            readOnly
                            placeholder=" "
                            className="input"
                        />
                        <span className="texto_label">Estado</span>
                    </label>

                    <label className="label">
                        <input
                            type="text"
                            value={city}
                            readOnly
                            placeholder=" "
                            className="input"
                        />
                        <span className="texto_label">Ciudad</span>
                    </label>

                    <label className="label">
                        <select
                            value={placeName}
                            onChange={(e) => setPlaceName(e.target.value)}
                            className="input"
                        >
                            <option value="" disabled>Selecciona tu colonia</option>
                            {places.map((place, index) => (
                                <option key={index} value={place.city}>{place.city}</option>
                            ))}
                        </select>
                        <span className="texto_label">Colonia</span>
                    </label>

                    <button className="iniciarSesion--Registrarse" onClick={handleRegister}>Registrarse</button>

                    <span>¿Ya tienes una cuenta? <span onClick={() => navigate("/login")} style={{ cursor: "pointer", color: "blue", textDecoration: "none", paddingTop: "10px", display: "inline-block" }}>Inicia sesión</span></span>

                    <Notificaciones message={message} setMessage={setMessage} />

                    {/* Caja de verificación */}
                    {showVerificationBox && (
                        <div className="VerificationOverlay">
                            <div className="VerificationBox">
                                <button className="close-button" onClick={closeVerificationBox}>×</button>
                                <h2>Verificación</h2>
                                <label>
                                    <input
                                        type="text"
                                        value={verificationCodeInput}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            if (value.length <= 6) {
                                                setVerificationCodeInput(value);
                                            }
                                        }}
                                        maxLength={6}
                                        placeholder="Ingresa el código de verificación"
                                        className="input"
                                    />
                                </label>
                                <button onClick={handleVerification}>Verificar</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Register;
