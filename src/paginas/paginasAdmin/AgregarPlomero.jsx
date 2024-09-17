import { useEffect, useRef, useState } from 'react';
import '../../styles/pages/agregarplomero.css';

const AgregarPlomero = ({ isVisible, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    yearsExperience: '',
    postalCode: '',
    state: '',
    city: '',
    placeName: '',
    services: [],
    workDays: [],
  });

  const [places, setPlaces] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [servicios, setServicios] = useState([]);
  const debounceTimeoutRef = useRef(null);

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

  const handlePostalCodeChange = (e) => {
    const value = e.target.value;
    setFormData(prevState => ({
      ...prevState,
      postalCode: value,
    }));

    if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);

    debounceTimeoutRef.current = setTimeout(() => {
      fetchLocationData(value);
    }, 500);
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    // Asegurarte de que la fecha esté en formato YYYY-MM-DD
    const formattedDate = date.split('T')[0];
    setFormData({
      ...formData,
      dateOfBirth: formattedDate,
    });
  };

  const handleExperienceChange = (e) => {
    const value = e.target.value;
    if (/^[0-9]*$/.test(value)) {
      setFormData({
        ...formData,
        yearsExperience: value,
      });
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    if (/^[0-9]{0,10}$/.test(value)) {
      setFormData({
        ...formData,
        phone: value,
      });
    }
  };

  const fetchLocationData = async (postalCode) => {
    try {
      const apikey = "ccf371c0-55a2-11ef-bf8f-abba38f078b9";
      const response = await fetch(`https://app.zipcodebase.com/api/v1/search?apikey=${apikey}&codes=${postalCode}&country=MX`);

      if (response.status === 429) {
        console.error('Límite de solicitudes excedido. Inténtalo más tarde.');
        setPlaces([]);
        setFormData(prevState => ({
          ...prevState,
          state: '',
          city: '',
          placeName: ''
        }));
        return;
      }

      const data = await response.json();

      if (data.results[postalCode] && data.results[postalCode].length > 0) {
        const locationInfo = data.results[postalCode][0];
        setPlaces(data.results[postalCode]);
        setFormData(prevState => ({
          ...prevState,
          state: locationInfo.state,
          city: locationInfo.province,
          placeName: ''
        }));
      } else {
        setPlaces([]);
        setFormData(prevState => ({
          ...prevState,
          state: '',
          city: '',
          placeName: ''
        }));
      }

    } catch (error) {
      console.error('Error para encontrar ubicación: ', error);
      setPlaces([]);
      setFormData(prevState => ({
        ...prevState,
        state: '',
        city: '',
        placeName: ''
      }));
    }
  };

  const highlightText = (text, highlight) => {
    if (!highlight) return text;

    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: 'yellow', fontWeight: 'bold' }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const filteredServicios = servicios.filter((servicio) =>
    servicio.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleServiceChange = (e, serviceName) => {
    const isChecked = e.target.checked;

    setFormData((prevState) => {
      let updatedServices;
      if (isChecked) {
        updatedServices = [...prevState.services, serviceName];
      } else {
        updatedServices = prevState.services.filter(
          (service) => service !== serviceName
        );
      }
      return { ...prevState, services: updatedServices };
    });
  };
  
  const handleWorkDaysChange = (e, dayValue) => {
    const isChecked = e.target.checked;

    setFormData((prevState) => {
      let updatedWorkDays;
      if (isChecked) {
        updatedWorkDays = [...prevState.workDays, dayValue];
      } else {
        updatedWorkDays = prevState.workDays.filter(
          (day) => day !== dayValue
        );
      }
      return { ...prevState, workDays: updatedWorkDays };
    });
  };

  {/* Guardar datos y enviar */}
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const sortedWorkDays = [...formData.workDays].sort(
      (a, b) => diasSemanaOrdenados.indexOf(a) - diasSemanaOrdenados.indexOf(b)
    );
  
    // Asegurarte de que la fecha de nacimiento esté en el formato correcto antes de enviar
    const formattedData = {
      ...formData,
      dateOfBirth: formData.dateOfBirth.split('T')[0], // Esto asegura que solo la fecha en formato YYYY-MM-DD se envíe
      workDays: sortedWorkDays,
    };
  
    try {
      const response = await fetch('http://localhost:5000/api/plomeros', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });
  
      if (response.ok) {
        alert('Plomero agregado con éxito');
        setFormData({
          name: '',
          lastName: '',
          phone: '',
          gender: '',
          dateOfBirth: '',
          yearsExperience: '',
          postalCode: '',
          state: '',
          city: '',
          placeName: '',
          services: [],
          workDays: [],
        });
        onClose();
      } else {
        alert('Error al agregar plomero');
      }
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
    }
  };

  if (!isVisible) return null;

  {/* Formulario: Nombre, Apellido y Fecha de nacimiento */}
  const datosFormularioAP = [
    { input: "input", name: "name", titulo: "Nombre", type: "text", placeholder: "Nombre Completo" },
    { input: "input", name: "lastName", titulo: "Apellido(s)", type: "text", placeholder: "Apellido(s)" },
  ];

  const diasSemanaOrdenados = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"];
  const diasTrabajo = [
    { value: "Lun", label: "Lunes" },
    { value: "Mar", label: "Martes" },
    { value: "Mie", label: "Miércoles" },
    { value: "Jue", label: "Jueves" },
    { value: "Vie", label: "Viernes" },
    { value: "Sab", label: "Sábado" },
    { value: "Dom", label: "Domingo" },
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>X</button>
        <div className="ContenedorZAP">
          <form onSubmit={handleSubmit} className="ZonaAgregarPlomero">
            <h1 className="TituloAgregarPlomero">Agregar Plomero</h1>

            {/* Nombre y Apellidos */}
            {datosFormularioAP.map((formap, index) => (
              <label key={index} className="label--a-p">
                <span className="texto--a-p">{formap.titulo}</span>
                <input
                  type={formap.type}
                  name={formap.name}
                  placeholder={formap.placeholder}
                  className="input--a-p"
                  value={formData[formap.name]}
                  onChange={handleChange}
                  readOnly={formap.readOnly || false}
                />
              </label>
            ))}

            {/* Fecha de nacimiento */}
            <label className="label--a-p">
              <span className="texto--a-p">Fecha de nacimiento</span>
              <input
                type="date" // Usar tipo "date" para que solo se seleccione la fecha
                name="dateOfBirth"
                placeholder="Fecha de nacimiento"
                className="input--a-p"
                value={formData.dateOfBirth}
                onChange={handleDateChange}
              />
            </label>

            {/* Teléfono */}
            <label className="label--a-p">
              <span className="texto--a-p">Teléfono</span>
              <input
                type="text" // Cambié a texto para tener más control sobre la entrada
                name="phone"
                placeholder="Teléfono Celular"
                className="input--a-p"
                value={formData.phone}
                onChange={handlePhoneChange}
                onWheel={(e) => e.target.blur()} // Deshabilitar scroll
                onKeyPress={(e) => {
                  if (e.key === '-' || e.key === '+') {
                    e.preventDefault(); // Evitar entrada de caracteres negativos o positivos
                  }
                }}
                style={{ MozAppearance: 'textfield' }} // Quitar botones de incremento en Firefox
              />
              <style jsx>{`
                input[type="text"]::-webkit-outer-spin-button,
                input[type="text"]::-webkit-inner-spin-button {
                  -webkit-appearance: none;
                  margin: 0;
                }
              `}</style>
            </label>

            {/* Género */}
            <label className="label--a-p">
              <span className="texto--a-p">Género</span>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="input--a-p"
              >
                <option value="" disabled>Seleccione género</option>
                <option value="Hombre">Hombre</option>
                <option value="Mujer">Mujer</option>
              </select>
            </label>

            {/* Años de experiencia */}
            <label className="label--a-p">
              <span className="texto--a-p">Años de experiencia</span>
              <input
                type="text" // Cambié a texto para tener más control sobre la entrada
                name="yearsExperience"
                placeholder="Años de experiencia"
                className="input--a-p"
                value={formData.yearsExperience}
                onChange={handleExperienceChange}
                onWheel={(e) => e.target.blur()} // Deshabilitar scroll
                onKeyPress={(e) => {
                  if (e.key === '-' || e.key === '+') {
                    e.preventDefault(); // Evitar entrada de caracteres negativos o positivos
                  }
                }}
                style={{ MozAppearance: 'textfield' }} // Quitar botones de incremento en Firefox
              />
              <style jsx>{`
                input[type="text"]::-webkit-outer-spin-button,
                input[type="text"]::-webkit-inner-spin-button {
                  -webkit-appearance: none;
                  margin: 0;
                }
              `}</style>
            </label>

            {/* Código Postal */}
            <label className="label--a-p">
              <span className="texto--a-p">Código postal</span>
              <input
                type="text"
                value={formData.postalCode}
                onChange={handlePostalCodeChange}
                placeholder=" "
                className="input--a-p"
              />
            </label>

            {/* Estado */}
            <label className="label--a-p">
              <span className="texto--a-p">Estado</span>
              <input
                type="text"
                value={formData.state}
                readOnly
                placeholder=" "
                className="input--a-p"
              />
            </label>

            {/* Ciudad */}
            <label className="label--a-p">
              <span className="texto--a-p">Ciudad</span>
              <input
                type="text"
                value={formData.city}
                readOnly
                placeholder=" "
                className="input--a-p"
              />
            </label>

            {/* Colonia */}
            <label className="label--a-p">
              <span className="texto--a-p">Colonia</span>
              <select
                value={formData.placeName}
                onChange={(e) => setFormData({ ...formData, placeName: e.target.value })}
                className="input--a-p"
              >
                <option value="" disabled>Selecciona tu colonia</option>
                {places.map((place, index) => (
                  <option key={index} value={place.city}>{place.city}</option>
                ))}
              </select>
            </label>

            {/* Días de trabajo */}
            <label className="label--a-p">
              <span className="texto--a-p-s">Días de Trabajo</span>
              <div className="servicios-container">
                {diasTrabajo.map((diaT, index) => (
                  <label key={index} className="servicio-checkbox">
                    <input
                      type="checkbox"
                      onChange={(e) => handleWorkDaysChange(e, diaT.value)}
                      checked={formData.workDays.includes(diaT.value)}
                    />
                    {diaT.label}
                  </label>
                ))}
              </div>
            </label>

            {/* Apartado para seleccionar servicios */}
            <label className="label--a-p">
              <span className="texto--a-p-s">Servicios</span>
              <div className="servicios-container">
                <input
                  type="text"
                  placeholder="Buscar servicios..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                {filteredServicios.length > 0 ? (
                  filteredServicios.map((servicio, index) => (
                    <label key={index} className="servicio-checkbox">
                      <input
                        type="checkbox"
                        name={`servicio${index + 1}`}
                        onChange={(e) => handleServiceChange(e, servicio.nombre)}
                      />
                      {highlightText(servicio.nombre, searchTerm)}
                    </label>
                  ))
                ) : (
                  <span>No hay resultados</span>
                )}
              </div>
            </label>
            <button type="submit" className="btn-ap">Agregar</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AgregarPlomero;
