import '../styles/components/TarjetaPlomero.css'
import {Link, useNavigate} from 'react-router-dom'
import { useContext } from 'react';
import Context from '../contexto/Context';
import CalendarIcon from '../iconos/CalendarIcon';
import MapPinIcon from '../iconos/MapPinIcon';
import WrenchIcon from '../iconos/WrenchIcon';
import StarIcon from '../iconos/StarIcon';
import StarIconFill from '../iconos/StarIconFill';
import StarIconHalf from '../iconos/StarIconHalf';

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

export function TarjetaPlomero({ nombre, servicios, ciudad, estado, nombrePlomero, numeroWhatsApp, diasdetrabajo, calificacion, disponible, genero, añosexp, profile_picture}){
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

    // Función para formatear la calificación a un decimal
    const formatearCalificacion = (calificacion) => {
        if (calificacion == null || isNaN(calificacion)) {
            return "0.0";
        }
        return parseFloat(calificacion).toFixed(1);
    };


    return (
        <div className="card">
            {profile_picture ? (
                <img 
                    className="card-img" 
                    src={`https://mpc.carrizales.dev/${profile_picture}`} 
                    alt={`Plomero ${nombrePlomero}`} 
                />
            ) : null}
            <div className="card-content">
                <div className="card-body"> {/* Contenedor para el contenido principal */}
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
                                ({formatearCalificacion(calificacion)})
                            </span>
                        </div>
                        <span className={`badge ${disponible ? 'badge-yes' : 'badge-no'}`}>
                            {disponible ? "Disponible" : "No Disponible"}
                        </span>
                    </div>
                    <h3 className="card-title">{nombreCorrecto}</h3>
                    <p className="card-subtitle">{genero === "Male" ? "Plomero" : genero === "Female" ? "Plomera" : "NoInfo"} | {añosexp == null ? "NoInfo" : `${añosexp} años de experiencia`} </p>
                    <div className="card-details">
                        <div className="detail">
                            <CalendarIcon />
                            <span>{diasdetrabajo}</span>
                        </div>
                        <div className="detail">
                            <MapPinIcon />
                            <span>{ciudadCorrecto}</span>
                        </div>
                    </div>
                    <div className="card-services">
                        <div className="service">
                            <WrenchIcon />
                            <span>{serviciosCorrecto == null ? "No hay información disponible" : serviciosCorrecto}</span>
                        </div>
                    </div>
                </div>
                <button className="button" onClick={handleWhatsAppClick}>Contratar</button>
            </div>
        </div>
    );
}