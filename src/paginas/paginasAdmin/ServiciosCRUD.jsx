import { useEffect, useState } from "react";
import AgregarServicio from "./AgregarServicio";

const ServiciosCRUD = () => {
    const [servicios, setServicios] = useState([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    
    const handleOpenModal = () => {
        setIsModalVisible(true);
    };
    
    const handleCloseModal = () => {
    setIsModalVisible(false);
    }
    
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

  return (
    <>
        <div className="Header-Servicios">
            <h2 className="titulo-servicios">Servicios Disponibles</h2>
            <button onClick={handleOpenModal}>Agregar</button>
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
                    {servicios.map((servicio) => (
                        <tr key={servicio._id}>
                            <td>{servicio.nombre}</td>
                            <td>{servicio.descripcion}</td>
                            <td>
                                <button className="tabla-acciones--editar">Editar</button>
                                <button className="tabla-acciones--eliminar">Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <AgregarServicio isVisible={isModalVisible} onClose={handleCloseModal} />
    </>
  )
}

export default ServiciosCRUD