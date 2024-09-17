import { useState, useRef, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom";
import Context from "../contexto/Context";
import Notificaciones from "../Components/Notificaciones";
import { sendVerificationCode } from '../utilities/utils';

const Register = () => {
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [places, setPlaces] = useState([]);
    const [placeName, setPlaceName] = useState('');
    const [state, setState] = useState('');
    const [city, setCity] = useState('');
    const [message, setMessage] = useState(null);
    const [showVerificationBox, setShowVerificationBox] = useState(false);
    const [verificationCodeInput, setVerificationCodeInput] = useState('');
    const [generatedVerificationCode, setGeneratedVerificationCode] = useState('');
    const debounceTimeoutRef = useRef(null);

    const { logeado, logearse } = useContext(Context);
    const navigate = useNavigate();

    useEffect(() => {
        if(logeado){
            navigate('./principal', {replace: true});
        }
    });

    const handlePostalCodeChange = (e) => {
        const value = e.target.value;
        setPostalCode(value);

        if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
        
        debounceTimeoutRef.current = setTimeout(() => {
            fetchLocationData(value)
        }, 500)

    };

    const fetchLocationData = async (postalCode) => {
        try{
            const apikey = "ccf371c0-55a2-11ef-bf8f-abba38f078b9"
            const response = await fetch(`https://app.zipcodebase.com/api/v1/search?apikey=${apikey}&codes=${postalCode}&country=MX`);
            
            if (response.status === 429) {
                console.error('Límite de solicitudes excedido. Inténtalo más tarde.');
                setMessage('error');
                return;
            }
            
            const data = await response.json();

            if (data.results[postalCode] && data.results[postalCode].length > 0){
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
            console.error('Error para encontrar ubicacion: ', error)
            setPlaces([]);
            setState('');
            setCity('');
        }
    };

    const handleRegister = async () => {
        if(username && password /*&& phone && postalCode && placeName*/) {
            if (password.length < 8){
                setMessage('passwordTooShort');
                return;
            }
    
            setMessage('verificationCode')
            const verificationCode = Math.floor(100000 + Math.random() * 900000);
            setGeneratedVerificationCode(verificationCode);
            const smsSent = await sendVerificationCode(phone, verificationCode);
            if (smsSent) {
                setShowVerificationBox(true);
                document.body.classList.add('modal-open');
            } else {
                setMessage('error');
            }
        } else {
            setMessage('error');
        }
    };

    const handleVerification = async () => {
        if (verificationCodeInput === generatedVerificationCode.toString()){
          const newUser = {
            username,
            password,
            phone,
            postalCode,
            placeName,
            state,
            city,
            rol: 'cliente'
          };
      
          try {
            const response = await fetch('http://localhost:5000/api/auth/register-cliente', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(newUser)
            });
      
            const data = await response.json();
            if (response.status === 201) {
              logearse(newUser);
              setMessage('success');
              setShowVerificationBox(false);
              document.body.classList.remove('modal-open');
              navigate('/principal', {replace: true});
            } else {
              console.error('Error al registrar cliente:', data.message);
              setMessage('error');
            }
          } catch (error) {
            console.error('Error al conectar con el backend:', error);
            setMessage('error');
          }
        } else {
          setMessage('wrongCode');
        }
    };

    const closeVerificationBox = () => { {/* Botón para cerrar el verificador de codigos de mensajes sms */}
        setShowVerificationBox(false);
        document.body.classList.remove('modal-open'); // Desbloquear el fondo
    };

  return (
    <div className="ContenedorPrincipal">
        <div className='PantallasSesion'>
            <div className="formulario--register--login">

                <h1 className='formulario__titulo' >Registrate</h1>
                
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

                <label className="label"> {/* Teléfono */}
                    <input
                        type="number" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder=" "
                        className="input"
                    />
                    <span className="texto_label">Teléfono</span>
                </label>
                
                <label className="label"> {/* Contraseña */}
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        placeholder=" " 
                        className="input"
                    />
                    <span className="texto_label">Contraseña</span>
                </label>
                
                <label className="label"> {/* Código Postal */}
                    <input 
                        type="text"
                        value={postalCode}
                        onChange={handlePostalCodeChange}
                        placeholder=" "
                        className="input"
                    />
                    <span className="texto_label">Código Postal</span>
                </label>
                
                <label className="label"> { /* Estado */}
                    <input 
                        type="text"
                        value={state}
                        readOnly
                        placeholder=" "
                        className="input"
                    />
                    <span className="texto_label">Estado</span>
                </label>

                <label className="label"> {/* Colonia */}
                    <select
                        value={placeName}
                        onChange={(e) => setPlaceName(e.target.value)}
                        className="input"
                    >
                        <option 
                            value="" 
                            disabled
                        >Selecciona tu colonia</option>
                        {places.map((place, index) => (
                            <option key={index} value={place.city}>{place.city}</option>
                        ))}
                    </select>
                    <span className="texto_label">Colonia</span>
                </label>
            
                <button className="iniciarSesion--Registrarse" onClick={handleRegister}>Registrarse</button>
            
                <Notificaciones message={message} setMessage={setMessage}/>
                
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
                                                setVerificationCodeInput(value)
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
  )
}

export default Register