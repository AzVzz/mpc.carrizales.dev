// src/components/PlomerosCRUD.js

import { useEffect, useState } from "react";
import AgregarPlomero from "./AgregarPlomero";
import Notificaciones from "../../Components/Notificaciones";
import { formatearDiasDeTrabajo } from "../../utils/diasTrabajo";
import AddCircleIcon from "../../iconos/AddCircleIcon";

const PlomerosCRUD = () => {
  const [plomeros, setPlomeros] = useState([]);
  const [allServices, setAllServices] = useState([]); // Nuevo estado para almacenar todos los servicios
  const [message, setMessage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentPlomero, setCurrentPlomero] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');

        // Realizamos las solicitudes paralelas con los encabezados de autorización
        const [plumbersRes, usersRes, workingDaysRes, workingDirectionsRes, servicesRes] = await Promise.all([
          fetch('https://mpc.carrizales.dev/api/plumbers', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }),
          fetch('https://mpc.carrizales.dev/api/users', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }),
          fetch('https://mpc.carrizales.dev/api/working_days', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }),
          fetch('https://mpc.carrizales.dev/api/working_directions', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }),
          fetch('https://mpc.carrizales.dev/api/services', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }),
        ]);

        // Verificar si las respuestas son exitosas
        if (
          !plumbersRes.ok ||
          !usersRes.ok ||
          !workingDaysRes.ok ||
          !workingDirectionsRes.ok ||
          !servicesRes.ok
        ) {
          throw new Error('Error al obtener los datos del servidor');
        }

        // Parseamos las respuestas a JSON
        const plumbersData = await plumbersRes.json();
        const usersData = await usersRes.json();
        const workingDaysData = await workingDaysRes.json();
        const workingDirectionsData = await workingDirectionsRes.json();
        const servicesData = await servicesRes.json();

        // Almacenar todos los servicios en el estado
        setAllServices(servicesData);

        // Asociamos los datos de users, working_days y working_directions con cada plomero
        let plomerosConDatos = await Promise.all(
          plumbersData.map(async (plomero) => {
            const user = usersData.find(user => user.id === plomero.user_id);
            const workingDays = workingDaysData.find(day => day.id === plomero.working_days_id);
            const workingDirections = workingDirectionsData.filter(direction => direction.user_id === plomero.user_id);

            // Petición para los servicios del plomero (incluyendo el token)
            const servicesRes = await fetch(`https://mpc.carrizales.dev/api/plumber-services/${plomero.user_id}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            });

            if (!servicesRes.ok) {
              throw new Error('Error al obtener los servicios del plomero');
            }

            const plomeroServicesData = await servicesRes.json();

            // Obtener los nombres de los servicios
            const servicios = plomeroServicesData.map(service => {
              const serviceDetails = servicesData.find(s => s.id === service.service_id);
              return serviceDetails ? serviceDetails.name : 'Sin Servicio';
            });

            return {
              ...plomero,
              username: user ? user.username : '',
              phone: user ? user.phone : '',
              directions: Array.isArray(workingDirections) ? workingDirections : [],
              workingDays: workingDays ? workingDays : {},
              servicios: servicios.join(', '),
            };
          })
        );

        // Ordenar los plomeros por user_id de menor a mayor
        plomerosConDatos.sort((a, b) => a.user_id - b.user_id);

        setPlomeros(plomerosConDatos);
      } catch (error) {
        console.error('Error al obtener los datos:', error);
        setMessage('Error al obtener los datos de los plomeros.');
      }
    };

    fetchData();
  }, []);

  const handleOpenModal = (plomero = null) => {
    setCurrentPlomero(plomero);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setCurrentPlomero(null);
    setIsModalVisible(false);
  };

  const handleDelete = async (userId) => {
    const confirmar = window.confirm("¿Estás seguro de eliminar este plomero?");
    if (!confirmar) return;

    try {
      const token = localStorage.getItem('token'); // Obtener el token del localStorage

      // 1. Eliminar asociaciones en plumber_service
      const deletePlumberServicesRes = await fetch(`https://mpc.carrizales.dev/api/plumbers/${userId}/plumber-services`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!deletePlumberServicesRes.ok) {
        const errorData = await deletePlumberServicesRes.json();
        throw new Error(errorData.error || 'Error al eliminar las asociaciones de servicios.');
      }

      // 2. Eliminar el plomero
      const deletePlumberRes = await fetch(`https://mpc.carrizales.dev/api/plumbers/${userId}/plumbers`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!deletePlumberRes.ok) {
        const errorData = await deletePlumberRes.json();
        throw new Error(errorData.error || 'Error al eliminar el plomero.');
      }

      // 3. Eliminar la dirección
      const deleteDirectionRes = await fetch(`https://mpc.carrizales.dev/api/plumbers/${userId}/direction`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!deleteDirectionRes.ok) {
        const errorData = await deleteDirectionRes.json();
        throw new Error(errorData.error || 'Error al eliminar la dirección.');
      }

      // 4. Eliminar el usuario
      const deleteUserRes = await fetch(`https://mpc.carrizales.dev/api/plumbers/${userId}/users`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!deleteUserRes.ok) {
        const errorData = await deleteUserRes.json();
        throw new Error(errorData.error || 'Error al eliminar el usuario.');
      }

      // Si todo salió bien, actualizar el estado
      setPlomeros(plomeros.filter(plomero => plomero.user_id !== userId));
      setMessage('Plomero eliminado correctamente');
    } catch (error) {
      console.error('Error al eliminar el plomero', error);
      setMessage(`Hubo un error al intentar eliminar el plomero: ${error.message}`);
    }
  };

  const handleUpdatePlomero = (updatedPlomero) => {
    console.log('Plomero Actualizado:', updatedPlomero); // Verificar la estructura

    // Extraer las propiedades necesarias de updatedPlomero
    const user = updatedPlomero.User;
    const workingDays = updatedPlomero.WorkingDay;
    const workingDirections = updatedPlomero.WorkingDirections || [];
    const services = updatedPlomero.Services || [];

    // Mapear los nombres de los servicios
    const servicios = Array.isArray(services) && services.length > 0
      ? services.map(service => service.name).join(', ')
      : 'Sin Servicios';

    // Crear un objeto plomero con todos los campos necesarios
    const plomeroConDatos = {
      ...updatedPlomero,
      username: user ? user.username : '',
      phone: user ? user.phone : '',
      directions: Array.isArray(workingDirections) ? workingDirections : [],
      workingDays: workingDays ? workingDays : {},
      servicios: servicios,
    };

    // Actualizar el estado 'plomeros' con el plomero actualizado
    setPlomeros(prev => prev.map(plomero =>
      plomero.user_id === plomeroConDatos.user_id ? plomeroConDatos : plomero
    ));

    // Cerrar el modal y mostrar mensaje de éxito
    handleCloseModal();
    setMessage('Plomero actualizado exitosamente');
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'Sin Info';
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
        <button className="titulo-servicios-button" onClick={() => handleOpenModal()}><AddCircleIcon/> Agregar</button>
      </div>
      <div className="tabla-container">
        <table className="tablaServicios">
          <thead>
            <tr>
              <th>ID</th> {/* Nueva columna para el ID */}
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
              <th>Días de trabajo</th>
              <th>Servicios</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {plomeros.map((plomero) => {
              const diasTrabajo = plomero.workingDays ? formatearDiasDeTrabajo(plomero.workingDays) : 'Sin Info';
              const direccion = Array.isArray(plomero.directions) && plomero.directions.length > 0 ? plomero.directions[0] : {};

              return (
                <tr key={plomero.user_id}>
                  <td>{plomero.user_id}</td> {/* Mostrar el ID del plomero */}
                  <td>{plomero.username}</td> {/* De la tabla users */}
                  <td>{plomero.first_name}</td> {/* De la tabla plumbers */}
                  <td>{plomero.last_name}</td> {/* De la tabla plumbers */}
                  <td>{plomero.phone}</td> {/* De la tabla users */}
                  <td>{plomero.gender}</td> {/* De la tabla plumbers */}
                  <td>{plomero.date_of_birth ? formatDate(plomero.date_of_birth) : 'Sin Info'}</td> {/* De la tabla plumbers */}
                  <td>{plomero.years_experience}</td> {/* De la tabla plumbers */}

                  <td>{direccion.postal_code || 'Sin Info'}</td>
                  <td>{direccion.state || 'Sin Info'}</td>
                  <td>{direccion.city || 'Sin Info'}</td>
                  <td>{direccion.neighborhood || 'Sin Info'}</td>

                  <td>{diasTrabajo}</td> {/* De la tabla working_days */}
                  <td>{plomero.servicios || 'Sin Servicios'}</td> {/* Servicios del plomero */}
                  <td>
                    <button className="tabla-acciones--editar" onClick={() => handleOpenModal(plomero)}>Editar</button>
                    <button className="tabla-acciones--eliminar" onClick={() => handleDelete(plomero.user_id)}>Eliminar</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {message && <Notificaciones message={message} setMessage={setMessage} />}

      <AgregarPlomero 
        isVisible={isModalVisible} 
        onClose={handleCloseModal}
        currentPlomero={currentPlomero}
        onUpdatePlomero={handleUpdatePlomero}
      />
    </>
  );
};

export default PlomerosCRUD;
