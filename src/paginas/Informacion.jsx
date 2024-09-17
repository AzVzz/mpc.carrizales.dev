import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom"
import '../styles/pages/informacion.css';
import Context from "../contexto/Context.jsx";

const Informacion = () => {
    const { nombre } = useParams();
    const [informacionPlomero, setInformacionPlomero] = useState(null);
    const navegacion = useNavigate();
    const { logeado } = useContext(Context);

    useEffect(() => {
        console.log(nombre)
        const fetchPlomero = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/plomeros/${nombre}`);
                
                if (response.headers.get('content-type').includes('application/json')) {
                    const data = await response.json();
                    setInformacionPlomero(data);
                } else {
                    console.error('El servidor no devolvió JSON.');
                }
            } catch (error) {
                console.error('Error al obtener la información del plomero:', error);
            }
        };
    
        fetchPlomero();
    }, [nombre]);

    if (!informacionPlomero) {
        <Navigate to="/contactanos" />
    }

    const volver = () => {
        navegacion(-1) // Vuelve 1 página atrás
    }

    const handleImagenClick = () => {
        document.getElementById('modal').style.display = 'block';
    }
    
    const handleCloseClick = () => {
        document.getElementById('modal').style.display = 'none';
    }

    const handleWhatsAppClick = () => {
        if (logeado && informacionPlomero) {
            window.location.href = `https://wa.me/${informacionPlomero.phone}?text=Hola%20quiero%20solicitar%20a%20${informacionPlomero.name}`;
        } else {
            navegacion('/login', { replace: true });
        }
    }

    if (!informacionPlomero) {
        return <div>Cargando...</div>; // Puedes agregar un loader o mensaje de carga
    }

    const { name, descripcion = "Descripción no disponible", calification = "N/A", workDays, services } = informacionPlomero;

    return (
        <div className="pantallaPrincipal"> 
            <div className="infoPlomero">
                <div className="headerPlomero">
                    <div className="cuadroImagen">
                        <img 
                            className='informacion-imagenPlomero' // Estilos foto plomero
                            src={`https://unavatar.io/x/${informacionPlomero.username}`}
                            alt='Plomero'
                            onClick={handleImagenClick} // Para hacer grande la imagen
                        />
                    </div>
                </div>
                <div className="nombrePlomero">
                    <h1>{name}</h1>
                    <p>{descripcion}</p>
                </div>
                <div className="detallesPlomero">
                    <div className="calificacion">
                        <span>{calification} ★</span>
                        <p>Calificación</p>
                    </div>
                    <div className="dias">
                        <span>{workDays.join(', ')}</span>
                        <p>Días</p>
                    </div>
                </div>
                <div className="reconocimientos">
                    <h3>Servicios</h3>
                    <div className="reconocimientos-iconos">
                        {services && services.length > 0 ? (
                            services.map((service, index) => (
                                <div key={index} className="icono">
                                    <p>{service}</p>
                                </div>
                            ))
                        ) : (
                            <p>No hay servicios disponibles</p>
                        )}
                    </div>
                </div>
                <div className="botones">
                    <button onClick={volver} className="botonInfoVolver">Volver</button>
                    <button className="botonWhatsappLogin" onClick={handleWhatsAppClick}>WhatsApp</button>
                </div>
                    
            </div>
            {/* Modal */}
            <div id="modal" className="modal">
                <span className="close" onClick={handleCloseClick}>&times;</span>
                <img className="modal-content" id="modal-image" src={`https://unavatar.io/x/${informacionPlomero.username}`} alt="Plomero"/>
            </div>
        </div>
    )
}

export default Informacion;
