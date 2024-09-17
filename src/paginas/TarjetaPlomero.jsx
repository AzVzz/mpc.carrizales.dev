import '../styles/components/TarjetaPlomero.css'
import {Link, useNavigate} from 'react-router-dom'
import { useContext } from 'react';
import Context from '../contexto/Context';

export function ZonaBusqueda({ checkBoxServicio, onChange}){
    return (
        <form>
            <label className='caja-servicios'>
                <input 
                    type='checkbox'
                    onChange={() => onChange(checkBoxServicio)}
                />
                {' '}
                {checkBoxServicio}
            </label>
        </form>
    )
}

/*  
    Función para poner el (nombre, ciudad y servicios) de manera correcta
    sin importar si esta mal escrita en minusculas o mayusculas
*/
const formatearTexto = (texto) => {
    return texto
        .split(' ') // Divide el texto en palabras
        .map(palabra => 
            palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase() // Capitaliza la primera letra de cada palabra y pone el resto en minúsculas
        )
        .join(' '); // Une las palabras de nuevo con un espacio
};

export function TarjetaPlomero({ nombre, servicios, ciudad, estado, nombrePlomero, numeroWhatsApp, diasdetrabajo, calificacion, disponible, genero, añosexp}){
    const nombreCorrecto = formatearTexto(nombre);
    const serviciosCorrecto = formatearTexto(servicios);
    const ciudadCorrecto = formatearTexto(ciudad);

    const {logeado} = useContext(Context);
    const navegacion = useNavigate();

    const handleWhatsAppClick=()=>{
        if ( logeado ) {
            window.location.href = `https://wa.me/${numeroWhatsApp}?text=Hola%20quiero%20solicitar%20a%20${nombreCorrecto}`;
        } else {
            navegacion('/login', {replace: true})
        }
    }


    return(
        <>
            <div className="card">
                <img className="card-img" src={`https://unavatar.io/x/${nombrePlomero}`} alt="Plomero"/>
                <div className="card-content">        
                    <div className="card-header">
                        <div className="rating">
                            {[...Array(5)].map((_, index) => {
                                if (index < Math.floor(calificacion)) {
                                return <StarIconFill key={index} className="star filled" />;
                                } else if (index === Math.floor(calificacion) && calificacion % 1 !== 0) {
                                return <StarIconHalf key={index} className="star half" />;
                                } else {
                                return <StarIcon key={index} className="star" />;
                                }
                            })}
                            <span className="rating-text">
                                ({calificacion == null ? "0" : calificacion})
                            </span>
                        </div>
                        <span className={`badge ${disponible ? 'badge-yes' : 'badge-no'}`}>{disponible ? "Disponible" : "No Disponible"}</span>
                    </div>
                    <h3 className="card-title">{nombreCorrecto}</h3>
                    <p className="card-subtitle">{genero === "H" ? "Plomero" : genero === "M" ? "Plomera" : "NoInfo"} | {añosexp == null ? "NoInfo" : `${añosexp} años de experiencia`} </p>
                    <div className="card-details">
                        <div className="detail">
                            <CalendarIcon />
                            <span>{diasdetrabajo}</span>
                        </div>
                        <div className="detail">
                            <MapPinIcon />
                            <span>{ciudadCorrecto}, {estado}</span> {/* Ciudad, Estado */}
                        </div>
                    </div>
                    <div className="card-services">
                        <div className="service">
                            <WrenchIcon />
                            <span>{serviciosCorrecto == null ? "No hay información disponible" : serviciosCorrecto}</span>
                        </div>
                    </div>
                    {nombre === "NoInfo" ? "" : <Link to={`/info/${nombre}`}><button className="button">Contratar</button></Link>}
                    
                </div>
            </div>
        </>
        /** <button className={logeado ? "botonWhatsappLogin" : "botonWhatsappLogout"} onClick={handleWhatsAppClick}>WhatsApp</button>*/
    )

    function CalendarIcon(props) {
        return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
        </svg>
        )
    }

    function MapPinIcon(props) {
        return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
        )
    }

    function StarIcon(props) {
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
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        )
    }

    function StarIconFill(props) {
        return (
            <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="fill"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        )
    }   

    function StarIconHalf(props) {
        return (
          <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <linearGradient id="half-fill">
                <stop offset="50%" stopColor="#000" /> {/* Mitad llena en negro */}
                <stop offset="50%" stopColor="#d3d3d3" stopOpacity="1" /> {/* Mitad vacía en gris */}
              </linearGradient>
            </defs>
            <polygon 
              fill="url(#half-fill)" 
              stroke="black"  /* Asegura que el borde de la mitad vacía sea negro */
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" 
            />
          </svg>
        );
    }

    function WrenchIcon(props) {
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
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
        )
    }
}