// src/components/EditarCamposPlomero.js

import React, { useContext, useEffect, useState } from 'react';
import Context from '../contexto/Context';
import CheckIcon from '../iconos/CheckIcon';
import XIcon from '../iconos/XIcon';
import './EditarCamposPlomero.css';

const EditarCamposPlomero = () => {
  const [plumberData, setPlumberData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { usuario } = useContext(Context);
  const [allServices, setAllServices] = useState([]);

  useEffect(() => {
    const url = `https://mpc.carrizales.dev/api/auth/profile/${usuario.username}`; 

    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${usuario.token}` 
          }
        });
        if (!response.ok) throw new Error('Error en la solicitud');

        const data = await response.json();
        
        if (!data.plumber) throw new Error('Plomero no encontrado');

        setPlumberData({
          user: data.user,
          plumber: data.plumber,
        });

        // Obtener todos los servicios disponibles
        const servicesResponse = await fetch('https://mpc.carrizales.dev/api/services', {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${usuario.token}`, // Incluye el token si es necesario
          },
        });
        if (!servicesResponse.ok) throw new Error('Error al obtener los servicios');

        const servicesData = await servicesResponse.json();
        setAllServices(servicesData);

      } catch (error) {
        console.error('Error al obtener los datos del plomero:', error);
      }
    };

    fetchData();
  }, [usuario.username, usuario.token]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    try {
      // Construir el objeto de plomero con todos los campos requeridos
      const updatedData = {
        username: plumberData.user.username,
        phone: plumberData.user.phone,
        postalCode: plumberData.user.direction.postal_code,
        neighborhood: plumberData.user.direction.neighborhood,
        state: plumberData.user.direction.state,
        city: plumberData.user.direction.city,
        firstName: plumberData.plumber.first_name,
        lastName: plumberData.plumber.last_name,
        gender: plumberData.plumber.gender,
        dateOfBirth: plumberData.plumber.date_of_birth,
        yearsExperience: plumberData.plumber.years_experience,
        available: plumberData.plumber.available,
        workDays: plumberData.plumber.WorkingDay,
        serviceIds: plumberData.plumber.Services.map(service => service.id),
        workingZones: plumberData.plumber.WorkingDirections.map(direction => ({
          postalCode: direction.postal_code,
          neighborhood: direction.neighborhood,
          state: direction.state,
          city: direction.city
        }))
        // Añade otros campos que necesites actualizar
      };
  
      console.log('Datos a enviar:', updatedData);
  
      const response = await fetch(`https://mpc.carrizales.dev/api/plumbers/${plumberData.user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${usuario.token}`,
        },
        body: JSON.stringify(updatedData),
      });
  
      if (!response.ok) {
        const errorText = await response.text();
        let errorData;
        try {
          errorData = JSON.parse(errorText);
        } catch (e) {
          console.error('Error del backend (no JSON):', errorText);
          throw new Error('Error al actualizar el perfil del plomero');
        }
        console.error('Error del backend:', errorData);
        throw new Error(errorData.error || 'Error al actualizar el perfil del plomero');
      }
  
      const data = await response.json();
      setPlumberData({
        user: data.user, // Asegúrate de que el backend devuelva también los datos del usuario
        plumber: data.plumber,
      });
      setIsEditing(false);
      alert('Perfil actualizado exitosamente.');
    } catch (error) {
      console.error('Error al actualizar el perfil del plomero:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    // Opcional: Recargar los datos originales desde el backend
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('user.')) {
      const field = name.split('.')[1];
      setPlumberData((prevData) => ({
        ...prevData,
        user: {
          ...prevData.user,
          [field]: type === 'checkbox' ? checked : value,
        },
      }));
    } else {
      setPlumberData((prevData) => ({
        ...prevData,
        plumber: {
          ...prevData.plumber,
          [name]: type === 'checkbox' ? checked : value,
        },
      }));
    }
  };

  const handleWorkingDayChange = (e) => {
    const { name, checked } = e.target;
    setPlumberData((prevData) => ({
      ...prevData,
      plumber: {
        ...prevData.plumber,
        WorkingDay: {
          ...prevData.plumber.WorkingDay,
          [name]: checked,
        },
      },
    }));
  };

  const handleServiceChange = (serviceId) => {
    setPlumberData((prevData) => {
      const services = prevData.plumber.Services || [];
      const isSelected = services.some((service) => service.id === serviceId);

      let updatedServices;
      if (isSelected) {
        updatedServices = services.filter((service) => service.id !== serviceId);
      } else {
        const serviceName = allServices.find((s) => s.id === serviceId)?.name || '';
        updatedServices = [...services, { id: serviceId, name: serviceName }];
      }

      return {
        ...prevData,
        plumber: {
          ...prevData.plumber,
          Services: updatedServices,
        },
      };
    });
  };

  const handleWorkingDirectionChange = (index, field, value) => {
    setPlumberData((prevData) => {
      const updatedDirections = [...prevData.plumber.WorkingDirections];
      updatedDirections[index][field] = value;
      return {
        ...prevData,
        plumber: {
          ...prevData.plumber,
          WorkingDirections: updatedDirections,
        },
      };
    });
  };

  if (!plumberData || allServices.length === 0) {
    return <p>Cargando datos del plomero...</p>;
  }

  const { user, plumber } = plumberData;
  const { available, WorkingDay, Services, WorkingDirections } = plumber;

  return (
    <div className="card-perfil-campos-plomero">
      <div className="card-header-perfil-campos-plomero">
        <h2 className="card-title-perfil-campos-plomero">Perfil Plomero</h2>
        {isEditing ? (
          <>
            <button onClick={handleSaveClick}>Guardar</button>
            <button onClick={handleCancelClick}>Cancelar</button>
          </>
        ) : (
          <button onClick={handleEditClick}>Editar</button>
        )}
      </div>
      <div className="card-content-perfil-campos-plomero">

        {/* Disponible */}
        <div className="field">
          <label className="field-label">Disponible:</label>
          <div className="field-value">
            {isEditing ? (
              <input
                type="checkbox"
                name="available"
                checked={available}
                onChange={handleInputChange}
              />
            ) : available ? (
              <>
                <CheckIcon color="#28a745" size={20} />
                <span className="field-text">Sí</span>
              </>
            ) : (
              <>
                <XIcon color="#dc3545" size={20} />
                <span className="field-text">No</span>
              </>
            )}
          </div>
        </div>

        {/* Días de trabajo */}
        <div className="field">
          <label className="field-label">Días de trabajo:</label>
          <ul className="list">
            {WorkingDay && Object.entries(WorkingDay).map(([day, isWorking]) => {
              const daysMap = {
                monday: "Lunes",
                tuesday: "Martes",
                wednesday: "Miércoles",
                thursday: "Jueves",
                friday: "Viernes",
                saturday: "Sábado",
                sunday: "Domingo"
              };

              return (
                <li key={day} className="list-item">
                  {isEditing ? (
                    <>
                      <input
                        type="checkbox"
                        name={day}
                        checked={isWorking}
                        onChange={handleWorkingDayChange}
                      />
                      <span className="list-text">{daysMap[day.toLowerCase()] || day}</span>
                    </>
                  ) : isWorking ? (
                    <>
                      <CheckIcon color="#28a745" size={16} />
                      <span className="list-text">{daysMap[day.toLowerCase()] || day}</span>
                    </>
                  ) : (
                    <>
                      <XIcon color="#dc3545" size={16} />
                      <span className="list-text">{daysMap[day.toLowerCase()] || day}</span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Servicios */}
        <div className="field">
          <label className="field-label">Servicios:</label>
          <ul className="list">
            {isEditing ? (
              allServices.map((service) => (
                <li key={service.id} className="list-item">
                  <input
                    type="checkbox"
                    checked={Services.some((s) => s.id === service.id)}
                    onChange={() => handleServiceChange(service.id)}
                  />
                  <span className="list-text">{service.name}</span>
                </li>
              ))
            ) : Services.length > 0 ? (
              Services.map((service) => (
                <li key={service.id} className="list-item">
                  <CheckIcon color="#28a745" size={16} />
                  <span className="list-text">{service.name}</span>
                </li>
              ))
            ) : (
              <li>No hay servicios disponibles</li>
            )}
          </ul>
        </div>

        {/* Direcciones de trabajo */}
        <div className="field">
          <label className="field-label">Direcciones de trabajo:</label>
          <ul className="list">
            {isEditing ? (
              WorkingDirections.map((direction, index) => (
                <li key={index} className="list-item">
                  <input
                    type="text"
                    name="neighborhood"
                    value={direction.neighborhood}
                    onChange={(e) => handleWorkingDirectionChange(index, 'neighborhood', e.target.value)}
                    placeholder="Colonia"
                  />
                  <input
                    type="text"
                    name="city"
                    value={direction.city}
                    onChange={(e) => handleWorkingDirectionChange(index, 'city', e.target.value)}
                    placeholder="Ciudad"
                  />
                  <input
                    type="text"
                    name="state"
                    value={direction.state}
                    onChange={(e) => handleWorkingDirectionChange(index, 'state', e.target.value)}
                    placeholder="Estado"
                  />
                  <input
                    type="text"
                    name="postal_code"
                    value={direction.postal_code}
                    onChange={(e) => handleWorkingDirectionChange(index, 'postal_code', e.target.value)}
                    placeholder="Código Postal"
                  />
                </li>
              ))
            ) : WorkingDirections.length > 0 ? (
              WorkingDirections.map((direction) => (
                <li key={direction.id} className="list-item">
                  <span className="list-text">
                    {direction.neighborhood}, {direction.city}, {direction.state}, CP: {direction.postal_code}
                  </span>
                </li>
              ))
            ) : (
              <li>No hay direcciones de trabajo disponibles</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EditarCamposPlomero;
