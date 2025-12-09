import { useEffect, useState } from "react";
import POSTservices from "../../dbmpc/Servicios/POSTServices";
import PUTservices from "../../dbmpc/Servicios/PUTservices"; // Importa el nuevo servicio

const AgregarServicio = ({ isVisible, onClose, servicio, fetchServices, setMessage }) => {
    const { postService, loading: loadingPost } = POSTservices();
    const { putService, loading: loadingPut } = PUTservices();
    const role_id = localStorage.getItem('role_id');

    if (role_id !== '3') {
        return <p>No tienes permiso para agregar o editar servicios.</p>;
    }

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');

    // Actualiza los campos del formulario cuando se selecciona un servicio
    useEffect(() => {
        if (servicio) {
            setNombre(servicio.name);
            setDescripcion(servicio.description);
        } else {
            resetForm();
        }
    }, [servicio]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const serviceData = { nombre, descripcion };

        try {
            if (servicio) {
                // Modo de edición: usa PUT
                await putService(serviceData, servicio.id);
            } else {
                // Modo de creación: usa POST
                await postService(serviceData);
            }
            fetchServices(); // Refresca la lista de servicios
            setMessage('success');
            resetForm();
            onClose();
        } catch (error) {
            console.error('Error en la solicitud:', error);
            setMessage('fail');
        }
    };

    const resetForm = () => {
        setNombre('');
        setDescripcion('');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    if (!isVisible) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close-button" onClick={handleClose}>X</button>
                <div className="ContenedorZAP">
                    <form onSubmit={handleSubmit} className="ZonaAgregarPlomero">
                        <h1 className="TituloAgregarPlomero">
                            {servicio ? 'Editar Servicio' : 'Agregar Servicio'}
                        </h1>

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

                        <label className="label">
                            <span className="texto--a-p">Descripción de servicio</span>
                            <textarea
                                type="text"
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)}
                                placeholder=" "
                                className="input--a-p"
                            />
                        </label>

                        <button type="submit" className="btn-ap" disabled={loadingPost || loadingPut}>
                            {servicio ? 'Editar' : 'Agregar'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AgregarServicio;
