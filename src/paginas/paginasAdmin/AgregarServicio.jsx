import { useEffect, useState } from "react"
import Notificaciones from "../../Components/Notificaciones";


const AgregarServicio = ({ isVisible, onClose }) => {

    const [servicios, setServicios] = useState([]);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('')
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        try {
          const response = await fetch('http://localhost:5000/api/servicios/agregar-servicio', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nombre, descripcion }),
          });
    
          if (response.ok) {
            const nuevoServicio = await response.json();
            setServicios([...servicios, nuevoServicio.servicio]);
            setMessage('success');
            setNombre('')
            setDescripcion('')
            onClose();
          } else if (response.status === 409){
            setMessage('duplicate');
          } else {
            setMessage('fail');
          }
        } catch (error) {
          console.error('Error en la solicitud:', error);
          setMessage('fail');
        }
      };
    

    useEffect(() => {
        const fetchServicios = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/servicios/obtener-servicios');
                const data = await response.json();
                setServicios(data);
            } catch (error) {
            console.error('Error al obtener los servicios:', error);
            }
        };

        fetchServicios();
    }, []);

    if (!isVisible) return null;

    return (
        <>
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close-button" onClick={onClose}>X</button>
                <div className="ContenedorZAP">
                    <form onSubmit={handleSubmit} className="ZonaAgregarPlomero">
                        <h1 className="TituloAgregarPlomero">Agregar Plomero</h1>

                        {/* Nombre Servicio */}
                        <label className="label">
                            <span className="texto--a-p">Nombre de servicio</span>
                            <input 
                                type="text"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                placeholder=" "
                                className="input--a-p"
                            />
                        </label>

                        {/* Descripción Servicio */}
                        <label className="label">
                            <span className="texto--a-p">Descripción de servicio</span>
                            <input 
                                type="text"
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)}
                                placeholder=" "
                                className="input--a-p"
                            />
                        </label>

                        <button onClick={handleSubmit} className="btn-ap">Agregar</button>

                        <Notificaciones message={message} setMessage={setMessage}/>

                    </form>
                </div>
            </div>
        </div>
            {/* Eliminar className= contenedorServicios y  tablaServicios */}
        </>
    )
  }
  
  export default AgregarServicio