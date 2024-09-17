import { useEffect, useState } from "react";
import AgregarPlomero from "./AgregarPlomero";

const PlomerosCRUD = () => {
  const [plomeros, setPlomeros] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
      const fetchPlomeros = async () => {
          try {
              const response = await fetch('http://localhost:5000/api/plomeros');
              const data = await response.json();
              setPlomeros(data);
          } catch (error) {
              console.error('Error al obtener los Plomeros:', error);
          }
      };

      fetchPlomeros();
  }, []);
  
  const handleOpenModal = () => {
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  }

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    const day = date.getUTCDate();
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getUTCFullYear();
    
    return `${day} de ${month} del ${year}`;
  };

  return (
    <>
      <div className="Header-Servicios">
        <h2 className="titulo-servicios">Lista de Plomeros</h2>
        <button onClick={handleOpenModal}>Agregar</button>
      </div>
      <div className="tabla-container">
        <table className="tablaServicios">
          <thead>
            <tr>
              <th>Nombre de usuario</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Teléfono</th>
              <th>Género</th>
              <th>Fecha de nacimiento</th>
              <th>Años de experiencia</th>
              <th>Código Postal</th>
              <th>Estado</th>
              <th>Ciudad</th>
              <th>Colonia</th>
              <th>Servicios</th>
              <th>Dias de trabajo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {plomeros.map((plomero) => (
                <tr key={plomero._id}>
                  <td>{plomero.username}</td>
                  <td>{plomero.name}</td>
                  <td>{plomero.lastName}</td>
                  <td>{plomero.phone}</td>
                  <td>{plomero.gender}</td>
                  <td>{formatDate(plomero.dateOfBirth)}</td>
                  <td>{plomero.yearsExperience}</td>
                  <td>{plomero.postalCode}</td>
                  <td>{plomero.state}</td>
                  <td>{plomero.city}</td>
                  <td>{plomero.placeName}</td>
                  <td>{plomero.services}</td>
                  <td>{plomero.workDays}</td>
                  <td>
                      <button className="tabla-acciones--editar">Editar</button>
                      <button className="tabla-acciones--eliminar">Eliminar</button>
                  </td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AgregarPlomero isVisible={isModalVisible} onClose={handleCloseModal} />
    </>
  );
}

export default PlomerosCRUD;
