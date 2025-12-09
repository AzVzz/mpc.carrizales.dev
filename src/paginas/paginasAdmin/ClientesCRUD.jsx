import { useEffect, useState } from "react";
import AddCircleIcon from "../../iconos/AddCircleIcon";

const ClientesCRUD = () => {
    const [clientes, setClientes] = useState([]);

    useEffect(() => {
        const fetchClientes = async () => {
          try {
            const response = await fetch('https://mpc.carrizales.dev/api/users');
            const data = await response.json();
            const clientesFiltrados = data.filter(cliente => cliente.role_id === 1); // Filtrar por role_id
            setClientes(clientesFiltrados);
          } catch (error) {
            console.error('Error al obtener los Clientes:', error);
          }
        };
      
        fetchClientes();
      }, []);


    const handleEliminarCliente = async (username) => {
        const confirmacion = window.confirm(`¿Estás seguro de que deseas eliminar al cliente con username: ${username}?`);
    
        if (confirmacion) {
            try {
                const response = await fetch(`http://localhost:5000/api/clientes/username/${username}`, {
                    method: 'DELETE',
                });
    
                if (response.ok) {
                    // Filtrar el cliente eliminado de la lista
                    setClientes(clientes.filter(cliente => cliente.username !== username));
                    alert('Cliente eliminado exitosamente.');
                } else {
                    console.error('Error al eliminar el Cliente');
                    alert('Hubo un problema al eliminar el cliente.');
                }
            } catch (error) {
                console.error('Error al eliminar el Cliente:', error);
                alert('Hubo un error al intentar eliminar el cliente.');
            }
        } else {
            alert('Eliminación cancelada.');
        }
    };

  return (
    <>
        <div className="Header-Servicios">
            <h2 className="titulo-servicios">Clientes</h2>
            <button className="titulo-servicios-button" onClick={() => handleOpenModal()}><AddCircleIcon/>Agregar</button>
        </div>
        <div className="tabla-container">
            <table className="tablaServicios">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Código Postal</th>
                        <th>Colonia</th>
                        <th>Estado</th>
                        <th>Ciudad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {clientes.map((cliente) => (
                        <tr key={cliente.id}>
                        <td>{cliente.username}</td>
                        <td>{cliente.phone}</td>
                        <td>{cliente.direction ? cliente.direction.postal_code : 'Sin Dirección'}</td>
                        <td>{cliente.direction ? cliente.direction.neighborhood : 'Sin Dirección'}</td>
                        <td>{cliente.direction ? cliente.direction.state : 'Sin Dirección'}</td>
                        <td>{cliente.direction ? cliente.direction.city : 'Sin Dirección'}</td>
                        <td>
                            <button className="tabla-acciones--editar">Editar</button>
                            <button 
                            className="tabla-acciones--eliminar"
                            onClick={() => handleEliminarCliente(cliente.username)}
                            >Eliminar</button>
                        </td>
                        </tr>
                    ))}
                    </tbody>
            </table>
        </div>
    </>
  )
}

export default ClientesCRUD