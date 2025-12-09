// src/components/AgregarPlomero.js

import { useEffect, useState, useRef } from 'react';
import '../../styles/pages/agregarplomero.css';

const AgregarPlomero = ({ isVisible, onClose, currentPlomero, onUpdatePlomero }) => {
  const token = localStorage.getItem('token');
  const apikey = "ccf371c0-55a2-11ef-bf8f-abba38f078b9"; // Clave API para las llamadas a la API de código postal

  // Estado para los campos del formulario
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone: '',
    postalCode: '',
    neighborhood: '',
    state: '',
    city: '',
    direction_id: '',
    role_id: 2,
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    yearsExperience: '',
    available: false,
    profilePicture: null,
    workDays: {
      monday: false,
      tuesday: false,
      wednesday: false,
      thursday: false,
      friday: false,
      saturday: false,
      sunday: false
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [places, setPlaces] = useState([]); // Colonias para el select
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState([]);
  const [workingZones, setWorkingZones] = useState([]);
  const debounceTimeoutRef = useRef(null);

  // Estado para servicios disponibles
  const [availableServices, setAvailableServices] = useState([]);

  // Fetch de servicios disponibles al crear el plomero
  useEffect(() => {
    const fetchServiciosDisponibles = async () => {
      try {
        const response = await fetch('https://mpc.carrizales.dev/api/services', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setAvailableServices(data); // Suponiendo que la respuesta contiene una lista de servicios
      } catch (error) {
        console.error('Error al obtener servicios:', error);
      }
    };

    fetchServiciosDisponibles();
  }, [token]);

  // Prellenar el formulario si se está editando un plomero
  useEffect(() => {
    if (currentPlomero) {
      console.log('Current Plomero:', currentPlomero); // Para depuración

      setFormData({
        username: currentPlomero.User.username || '',
        password: '', // No prellenamos la contraseña por seguridad
        phone: currentPlomero.User.phone || '',
        postalCode: currentPlomero.User.direction.postal_code || '',
        neighborhood: currentPlomero.User.direction.neighborhood || '',
        state: currentPlomero.User.direction.state || '',
        city: currentPlomero.User.direction.city || '',
        direction_id: currentPlomero.direction_id || '',
        role_id: currentPlomero.role_id || 2,
        firstName: currentPlomero.first_name || '',
        lastName: currentPlomero.last_name || '',
        gender: currentPlomero.gender || '',
        dateOfBirth: currentPlomero.date_of_birth ? currentPlomero.date_of_birth.split('T')[0] : '',
        yearsExperience: currentPlomero.years_experience || '',
        available: currentPlomero.available || false,
        workDays: {
          monday: currentPlomero.workingDays?.monday || false,
          tuesday: currentPlomero.workingDays?.tuesday || false,
          wednesday: currentPlomero.workingDays?.wednesday || false,
          thursday: currentPlomero.workingDays?.thursday || false,
          friday: currentPlomero.workingDays?.friday || false,
          saturday: currentPlomero.workingDays?.saturday || false,
          sunday: currentPlomero.workingDays?.sunday || false,
        }
      });

      // Preseleccionar servicios asociados al plomero
      setServiciosSeleccionados(currentPlomero.Services.map(service => service.id) || []);

      // Preseleccionar zonas de trabajo asociadas al plomero
      const mappedWorkingZones = currentPlomero.WorkingDirections.map(zone => ({
        postalCode: zone.postal_code,
        neighborhood: zone.neighborhood,
        state: zone.state,
        city: zone.city
      }));

      console.log('Mapped Working Zones:', mappedWorkingZones); // Para depuración
      setWorkingZones(mappedWorkingZones || []);

      // Realizar llamada a la API para obtener las colonias basadas en el código postal existente
      fetchColoniesAndEnsureExisting(mappedWorkingZones);
    } else {
      // Si es un nuevo plomero, reiniciamos los campos
      resetForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPlomero]);

  const resetForm = () => {
    setFormData({
      username: '',
      password: '',
      phone: '',
      postalCode: '',
      neighborhood: '',
      state: '',
      city: '',
      direction_id: '',
      role_id: 2,
      firstName: '',
      lastName: '',
      gender: '',
      dateOfBirth: '',
      yearsExperience: '',
      available: false,
      profilePicture: null, // Resetear imagen
      workDays: {
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
        sunday: false
      }
    });
    setServiciosSeleccionados([]);
    setWorkingZones([]);
    setPlaces([]);
    setMessage(null);
  };

  const fetchColoniesAndEnsureExisting = async (workingZones) => {
    if (workingZones.length === 0) return;

    // Suponiendo que utilizas el primer código postal para obtener colonias
    const existingPostalCode = workingZones[0].postalCode;
    const existingNeighborhood = workingZones[0].neighborhood;

    try {
      const response = await fetch(`https://app.zipcodebase.com/api/v1/search?apikey=${apikey}&codes=${existingPostalCode}&country=MX`);
      const data = await response.json();

      if (data.results[existingPostalCode] && data.results[existingPostalCode].length > 0) {
        const apiColonyList = data.results[existingPostalCode].map(place => place.neighborhood || place.city);

        // Verificar si la colonia existente está en la lista de la API
        if (!apiColonyList.includes(existingNeighborhood)) {
          // Agregar la colonia existente manualmente
          setPlaces([...apiColonyList, existingNeighborhood]);
        } else {
          // Establecer las colonias obtenidas de la API
          setPlaces(apiColonyList);
        }
      } else {
        // No se encontraron colonias para el código postal
        setPlaces([]);
      }
    } catch (error) {
      console.error('Error al obtener las colonias:', error);
      setPlaces([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const {
      username,
      password,
      phone,
      postalCode,
      neighborhood,
      state,
      city,
      workDays,
      firstName,
      lastName,
      gender,
      dateOfBirth,
      yearsExperience,
      profilePicture,
    } = formData;

    // Validaciones del formulario
    if (!username || (!currentPlomero && !password) || !phone || !postalCode || !neighborhood || !state || !city ||
      !firstName || !lastName || !gender || !dateOfBirth || !yearsExperience) {
      setMessage('Por favor, completa todos los campos requeridos.');
      return;
    }

    // Validar longitud de la contraseña si estamos creando
    if (!currentPlomero && password.length < 8) {
      setMessage('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    // Validar que haya al menos una zona de trabajo
    if (workingZones.length === 0) {
      setMessage('Por favor, agrega al menos una zona de trabajo.');
      return;
    }

    // Construir el objeto de plomero con todos los campos requeridos
    const newPlumber = {
      username,
      phone,
      postalCode,
      neighborhood,
      state,
      city,
      workDays,
      firstName,
      lastName,
      gender,
      dateOfBirth,
      yearsExperience,
      serviceIds: serviciosSeleccionados,
      workingZones // Enviamos las zonas de trabajo al backend
    };

    // Incluir la contraseña solo si estamos creando
    if (!currentPlomero) {
      newPlumber.password = password;
    }

    const apiUrl = currentPlomero
      ? `https://mpc.carrizales.dev/api/plumbers/${currentPlomero.user_id}`
      : 'https://mpc.carrizales.dev/api/plumbers';

    setIsSubmitting(true); // Establece el estado de envío a verdadero

    try {
      // Hacer la solicitud para agregar o editar el plomero
      const response = await fetch(apiUrl, {
        method: currentPlomero ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(newPlumber),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Response Data:', data.plumber);
        
        if (currentPlomero) {
          onUpdatePlomero(data.plumber); // Actualizar en el estado padre
          setMessage('Plomero editado con éxito.');
        } else {
          onUpdatePlomero(data.plumber); // Agregar al estado padre
          setMessage('Plomero agregado con éxito.');
        }
        resetForm();
        onClose(); // Cerrar el formulario modal o interfaz actual
      } else {
        const errorData = await response.json();
        setMessage(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      setMessage('Hubo un error al intentar agregar/editar el plomero.');
    } finally {
      setIsSubmitting(false); // Restablece el estado de envío
    }
  };





  

  // Función para manejar cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Ajuste para convertir 'gender' a 'Male' o 'Female' con mayúscula inicial
    const adjustedValue = name === 'gender' ? value.charAt(0).toUpperCase() + value.slice(1) : value;

    setFormData((prevData) => ({
      ...prevData,
      [name]: adjustedValue,
    }));
  };

  // NUEVO: Manejar la selección de imagen
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prevData) => ({
        ...prevData,
        profilePicture: file, // Guardamos el archivo seleccionado
      }));
    }
  };

  // Función para manejar cambios en los días de trabajo
  const handleWorkDaysChange = (e, day) => {
    setFormData((prevData) => ({
      ...prevData,
      workDays: {
        ...prevData.workDays,
        [day]: e.target.checked
      }
    }));
  };

  // Función para manejar cambios en el código postal con debounce
  const handlePostalCodeChange = (e) => {
    const value = e.target.value;
    setFormData((prevData) => ({
      ...prevData,
      postalCode: value,
    }));

    // Lógica de debounce para evitar múltiples llamadas a la API
    if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);

    debounceTimeoutRef.current = setTimeout(() => {
      if (value.length === 5) {
        fetchLocationData(value);
      } else {
        setPlaces([]);
        setFormData((prevData) => ({
          ...prevData,
          state: '',
          city: '',
          neighborhood: ''
        }));
      }
    }, 500); // Esperar 500ms después de que el usuario deja de escribir
  };

  // Función para obtener información de ubicación basada en el código postal
  const fetchLocationData = async (postalCode) => {
    try {
      const response = await fetch(`https://app.zipcodebase.com/api/v1/search?apikey=${apikey}&codes=${postalCode}&country=MX`);

      if (response.status === 429) {
        console.error('Límite de solicitudes excedido. Inténtalo más tarde.');
        setMessage('error');
        return;
      }

      const data = await response.json();

      if (data.results[postalCode] && data.results[postalCode].length > 0) {
        const locationInfo = data.results[postalCode][0];
        const apiColonyList = data.results[postalCode].map(place => place.neighborhood || place.city);

        // Actualizar las colonias y otros campos relacionados
        setPlaces(apiColonyList);
        setFormData((prevData) => ({
          ...prevData,
          state: locationInfo.state,
          city: locationInfo.province,
          neighborhood: locationInfo.neighborhood || '',
        }));
      } else {
        setPlaces([]);
        setFormData((prevData) => ({
          ...prevData,
          state: '',
          city: '',
          neighborhood: ''
        }));
      }
    } catch (error) {
      console.error('Error al obtener la ubicación:', error);
      setPlaces([]);
      setFormData((prevData) => ({
        ...prevData,
        state: '',
        city: '',
        neighborhood: ''
      }));
    }
  };

  // Función para manejar cambios en los servicios seleccionados
  const handleServiceChange = (serviceId) => {
    setServiciosSeleccionados((prevSeleccionados) => {
      if (prevSeleccionados.includes(serviceId)) {
        return prevSeleccionados.filter(id => id !== serviceId);
      } else {
        return [...prevSeleccionados, serviceId];
      }
    });
  };

  // Función para agregar una nueva zona de trabajo
  const handleAddWorkingZone = () => {
    setWorkingZones([...workingZones, {
      postalCode: '',
      neighborhood: '',
      state: '',
      city: ''
    }]);
  };

  // Función para eliminar una zona de trabajo
  const handleRemoveWorkingZone = (index) => {
    setWorkingZones(workingZones.filter((_, i) => i !== index));
  };

  // Función para manejar cambios en las zonas de trabajo
  const handleWorkingZoneChange = (index, field, value) => {
    const updatedZones = [...workingZones];
    updatedZones[index][field] = value;
    setWorkingZones(updatedZones);
  };

  if (!isVisible) return null; // No muestra el modal si no está visible

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>X</button>
        <form onSubmit={handleSubmit} className="ZonaAgregarPlomero">
          <h1 className="TituloAgregarPlomero">{currentPlomero ? 'Editar Plomero' : 'Agregar Plomero'}</h1>

          {/* Nombre */}
          <label className="label">
            <span className="texto--a-p">Nombre</span>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="input--a-p"
              required
            />
          </label>

          {/* Apellido */}
          <label className="label">
            <span className="texto--a-p">Apellido</span>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="input--a-p"
              required
            />
          </label>

          {/* Teléfono */}
          <label className="label">
            <span className="texto--a-p">Teléfono</span>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="input--a-p"
              required
            />
          </label>

          {/* Nombre de Usuario */}
          <label className="label">
            <span className="texto--a-p">Nombre de usuario</span>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="input--a-p"
              required
            />
          </label>

          {/* Contraseña */}
          {!currentPlomero && (
            <label className="label">
              <span className="texto--a-p">Contraseña</span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input--a-p"
                required
              />
            </label>
          )}

          {/* Dirección */}
          <h3 className="TituloAgregarPlomero">Dirección</h3>

          {/* Código Postal */}
          <label className="label">
            <span className="texto--a-p">Código Postal</span>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handlePostalCodeChange}
              className="input--a-p"
              required
            />
          </label>

          {/* Estado */}
          <label className="label">
            <span className="texto--a-p">Estado</span>
            <input
              type="text"
              name="state"
              value={formData.state}
              readOnly
              className="input--a-p"
              required
            />
          </label>

          {/* Ciudad */}
          <label className="label">
            <span className="texto--a-p">Ciudad</span>
            <input
              type="text"
              name="city"
              value={formData.city}
              readOnly
              className="input--a-p"
              required
            />
          </label>

          {/* Colonia */}
          <label className="label">
            <span className="texto--a-p">Colonia</span>
            <select
              name="neighborhood"
              value={formData.neighborhood}
              onChange={handleChange}
              className="input--a-p"
              required
            >
              <option value="" disabled>Selecciona tu colonia</option>
              {places.map((place, index) => (
                <option key={index} value={place}>
                  {place}
                </option>
              ))}
            </select>
          </label>
          
          <h3 className="TituloAgregarPlomero">Información Personal</h3>
          
          {/* Género */}
          <label className="label">
            <span className="texto--a-p">Género</span>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="input--a-p"
              required
            >
              <option value="" disabled>Selecciona Género</option>
              <option value="Male">Masculino</option>
              <option value="Female">Femenino</option>
              <option value="Other">Otro</option>
            </select>
          </label>

          {/* Fecha de Nacimiento */}
          <label className="label">
            <span className="texto--a-p">Fecha de Nacimiento</span>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="input--a-p"
              required
            />
          </label>

          {/* Años de Experiencia */}
          <label className="label">
            <span className="texto--a-p">Años de Experiencia</span>
            <input
              type="number"
              name="yearsExperience"
              value={formData.yearsExperience}
              onChange={handleChange}
              className="input--a-p"
              required
            />
          </label>
          
          {/* Días de Trabajo */}
          <fieldset className="fieldset-dias_de_trabajo">
            <legend>Días de Trabajo:</legend>
            {Object.keys(formData.workDays).map((day) => (
              <label key={day} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={formData.workDays[day]}
                  onChange={(e) => handleWorkDaysChange(e, day)}
                />
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </label>
            ))}
          </fieldset>

          {/* Servicios */}
          <fieldset className="fieldset-servicios">
            <legend>Servicios:</legend>
            {availableServices.map((servicio) => (
              <label key={servicio.id} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={serviciosSeleccionados.includes(servicio.id)}
                  onChange={() => handleServiceChange(servicio.id)}
                />
                {servicio.name}
              </label>
            ))}
          </fieldset>

          {/* Zonas de Trabajo */}
          <fieldset className="fieldset-zonas_trabajo">
            <legend>Zonas de Trabajo:</legend>
            {workingZones.map((zone, index) => (
              <div key={index} className="working-zone">
                {/* Código Postal */}
                <label className="label">
                  <span className="texto--a-p">Código Postal:</span>
                  <input
                    type="text"
                    value={zone.postalCode}
                    onChange={(e) => handleWorkingZoneChange(index, 'postalCode', e.target.value)}
                    className="input--a-p"
                    required
                  />
                </label>
                {/* Estado */}
                <label className="label">
                  <span className="texto--a-p">Estado:</span>
                  <input
                    type="text"
                    value={zone.state}
                    onChange={(e) => handleWorkingZoneChange(index, 'state', e.target.value)}
                    className="input--a-p"
                    required
                  />
                </label>
                {/* Ciudad */}
                <label className="label">
                  <span className="texto--a-p">Ciudad:</span>
                  <input
                    type="text"
                    value={zone.city}
                    onChange={(e) => handleWorkingZoneChange(index, 'city', e.target.value)}
                    className="input--a-p"
                    required
                  />
                </label>
                {/* Colonia */}
                <label className="label">
                  <span className="texto--a-p">Colonia:</span>
                  <select
                    name="neighborhood"
                    value={zone.neighborhood}
                    onChange={(e) => handleWorkingZoneChange(index, 'neighborhood', e.target.value)}
                    className="input--a-p"
                    required
                  >
                    <option value="" disabled>Selecciona tu colonia</option>
                    {places.map((place, idx) => (
                      <option key={idx} value={place}>
                        {place}
                      </option>
                    ))}
                  </select>
                </label>
                <button type="button" onClick={() => handleRemoveWorkingZone(index)} className="btn-remove-zone">
                  Eliminar Zona
                </button>
              </div>
            ))}
            <button type="button" onClick={handleAddWorkingZone} className="btn-add-zone">
              Agregar Zona de Trabajo
            </button>
          </fieldset>

            {/*
            
            
            <label className="label">
              <span className="texto--a-p">Foto de Perfil</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange} // Manejar cambios en el archivo seleccionado
                className="input--a-p"
              />
            </label>
            
            */}

          {message && <div className={`message ${message === 'error' ? 'error' : 'success'}`}>{message}</div>}

          <button type="submit" disabled={isSubmitting} className="btn-submit">
            {isSubmitting ? 'Enviando...' : (currentPlomero ? 'Editar Plomero' : 'Agregar Plomero')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AgregarPlomero;
