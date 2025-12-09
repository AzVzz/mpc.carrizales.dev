import { useEffect, useState } from "react";
import GETservices from "../../dbmpc/Servicios/GETservices.jsx";
import DELETEservices from "../../dbmpc/Servicios/DELETEservices.jsx";
import AgregarServicio from "./AgregarServicio";
import Notificaciones from "../../Components/Notificaciones";
import AddCircleIcon from "../../iconos/AddCircleIcon";

const ServiciosCRUD = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
    const [message, setMessage] = useState(null);

    const { deleteService, loading: deleting, error: deleteError } = DELETEservices();

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        const { services, error } = await GETservices();
        setServices(services);
        setError(error);
        setLoading(false);
    };

    const handleOpenModal = (servicio = null) => {
        setServicioSeleccionado(servicio);
        setIsModalVisible(true);
    };

    const handleCloseModal = () => {
        setIsModalVisible(false);
        setServicioSeleccionado(null);
    };

    const handleEliminar = async (id) => {
        const confirmar = window.confirm("¿Estás seguro de eliminar este servicio?");
        if (!confirmar) return;

        const success = await deleteService(id);
        if (success) {
            setMessage('Servicio eliminado correctamente');
            setServices(prevServicios => prevServicios.filter(servicio => servicio.id !== id));
        } else {
            setMessage(deleteError || 'Error al eliminar el servicio');
        }
    };

    if (loading) return <p>Cargando servicios...</p>;
    if (error) return <p>Error al cargar servicios: {error}</p>;

    return (
        <>
            <div className="Header-Servicios">
                <h2 className="titulo-servicios">Servicios Disponibles</h2>
                <button className="titulo-servicios-button" onClick={() => handleOpenModal()}><AddCircleIcon/>Agregar</button>
            </div>
            <div className="tabla-container">
                <table className="tablaServicios">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map((servicio) => (
                            <tr key={servicio.id}>
                                <td>{servicio.name}</td>
                                <td>{servicio.description}</td>
                                <td>
                                    <button
                                        className="tabla-acciones--editar"
                                        onClick={() => handleOpenModal(servicio)}
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        className="tabla-acciones--eliminar"
                                        onClick={() => handleEliminar(servicio.id)}
                                        disabled={deleting}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AgregarServicio
                isVisible={isModalVisible}
                onClose={handleCloseModal}
                servicio={servicioSeleccionado}
                fetchServices={fetchServices}
                setMessage={setMessage} // Pasar la función setMessage como prop
            />
            <Notificaciones message={message} setMessage={setMessage} />
        </>
    );
};

export default ServiciosCRUD;
