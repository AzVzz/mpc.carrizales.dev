import Context from '../contexto/Context';
import { useEffect, useState, useContext } from 'react';
import { TarjetaPlomero } from './TarjetaPlomero.jsx';
import { formatearDiasDeTrabajo } from '../utils/diasTrabajo.js';
import { ServiciosFiltro } from './ServiciosFiltro.jsx';
import GETusers from '../dbmpc/Usuarios/GETusers.jsx';
import Select from 'react-select'; // Importa el componente Select
import '../styles/pages/Plomeros.css';

export default function Plomeros() {
    const { plumbers, loading, error } = GETusers();
    const [plomeros, setPlomeros] = useState([]);
    const [filteredPlomeros, setFilteredPlomeros] = useState([]);
    const { usuario, logeado } = useContext(Context);
    const [selectedServices, setSelectedServices] = useState([]);
    const [selectedState, setSelectedState] = useState('');
    const [selectedMunicipality, setSelectedMunicipality] = useState('');
    const [municipios, setMunicipios] = useState([]);

    // Lista de estados
    const estadosMap = {
        'aguascalientes': 'Aguascalientes',
        'baja_california': 'Baja California',
        'baja_california_sur': 'Baja California Sur',
        'campeche': 'Campeche',
        'cdmx': 'Ciudad de México',
        'chiapas': 'Chiapas',
        'chihuahua': 'Chihuahua',
        'coahuila': 'Coahuila de Zaragoza',
        'colima': 'Colima',
        'durango': 'Durango',
        'estado_de_mexico': 'Estado de México',
        'guanajuato': 'Guanajuato',
        'guerrero': 'Guerrero',
        'hidalgo': 'Hidalgo',
        'jalisco': 'Jalisco',
        'michoacan': 'Michoacán',
        'morelos': 'Morelos',
        'nayarit': 'Nayarit',
        'nuevo_leon': 'Nuevo León',
        'oaxaca': 'Oaxaca',
        'puebla': 'Puebla',
        'queretaro': 'Querétaro',
        'quintana_roo': 'Quintana Roo',
        'san_luis_potosi': 'San Luis Potosí',
        'sinaloa': 'Sinaloa',
        'sonora': 'Sonora',
        'tabasco': 'Tabasco',
        'tamaulipas': 'Tamaulipas',
        'tlaxcala': 'Tlaxcala',
        'veracruz': 'Veracruz',
        'yucatan': 'Yucatán',
        'zacatecas': 'Zacatecas',
    };

    // Efecto para actualizar los municipios basados en el estado seleccionado
    useEffect(() => {
        if (selectedState) {
            const estadoAmigable = estadosMap[selectedState];
    
            if (estadoAmigable) {
                fetch(`https://mpc.carrizales.dev/api/municipios/${selectedState}`)
                    .then((response) => response.json())
                    .then((data) => {
                        const municipioNames = data.map(municipio => municipio.nombre_municipio);
                        setMunicipios(municipioNames);
                    })
                    .catch((error) => {
                        console.error('Error al cargar municipios:', error);
                        setMunicipios([]);
                    });
            }
        }
    }, [selectedState]);

    // Filtrar plomeros por estado, municipio y disponibilidad
    useEffect(() => {
        const filterPlomeros = () => {
            const userState = usuario?.state?.toLowerCase() || estadosMap[selectedState]?.toLowerCase();
            const userCity = usuario?.city?.toLowerCase() || selectedMunicipality?.toLowerCase();

            const availablePlomeros = plumbers.filter(plomero => {
                if (!plomero.plumber.WorkingDirections) return false;
                const direccion = plomero.plumber.WorkingDirections[0];
                return (
                    plomero.plumber.available &&
                    direccion.state.toLowerCase() === userState &&
                    direccion.city.toLowerCase() === userCity
                );
            });

            setPlomeros(availablePlomeros);
            setFilteredPlomeros(availablePlomeros);
        };

        if ((usuario && usuario.state && usuario.city) || (selectedState && selectedMunicipality)) {
            filterPlomeros();
        } else {
            setPlomeros([]);
            setFilteredPlomeros([]);
        }
    }, [selectedState, selectedMunicipality, plumbers, usuario]);

    // Manejar cambios en los servicios seleccionados
    const handleServicesChange = (selected) => {
        setSelectedServices(selected);
    };

    // Filtrar plomeros según los servicios seleccionados
    useEffect(() => {
        if (selectedServices.length === 0) {
            setFilteredPlomeros(plomeros);
        } else {
            const filtered = plomeros.filter(plomero =>
                plomero.plumber.Services.some(servicio => selectedServices.includes(servicio.name))
            );
            setFilteredPlomeros(filtered);
        }
    }, [selectedServices, plomeros]);

    if (loading) return <p>Cargando plomeros...</p>;
    if (error) return <p>Error al cargar plomeros: {error}</p>;

    // Preparar las opciones para React Select
    const estadoOptions = Object.keys(estadosMap).map(estadoKey => ({
        value: estadoKey,
        label: estadosMap[estadoKey],
    }));

    const municipioOptions = municipios.map(municipio => ({
        value: municipio,
        label: municipio,
    }));

    return (
        <div className="ContenedorPrincipal">
            <div className="layout">
                <aside className="sidebar">
                    <ServiciosFiltro onChange={handleServicesChange} titulo="Servicio requerido"/>
                </aside>

                <main className="main-content">
                    <h2>Plomeros disponibles en {usuario ? `${usuario.state} - ${usuario.city}` : selectedState && selectedMunicipality ? `${selectedState} - ${selectedMunicipality}` : "Selecciona un estado y municipio"}</h2>

                    {!usuario && (
                        <>
                            <div>
                                <label>
                                    Selecciona un estado:
                                </label>
                                <Select
                                    options={estadoOptions}
                                    value={estadoOptions.find(option => option.value === selectedState)}
                                    onChange={selectedOption => setSelectedState(selectedOption.value)}
                                />
                            </div>

                            {selectedState && (
                                <div>
                                    <label>Selecciona un municipio:</label>
                                    <Select
                                        options={municipioOptions}
                                        value={municipioOptions.find(option => option.value === selectedMunicipality)}
                                        onChange={selectedOption => setSelectedMunicipality(selectedOption.value)}
                                    />
                                </div>
                            )}
                        </>
                    )}

                    <section className="ZonaTarjetas">
                        {filteredPlomeros.length > 0 ? (
                            filteredPlomeros.map(plomero => {
                                const { id, username = "Sin Nombre de Usuario", plumber: { first_name, last_name, gender, years_experience, rating, available, Services, WorkingDirections, WorkingDay }, phone, profile_picture } = plomero;
                                const servicios = Services ? Services.map(service => service.name).join(', ') : "No Info";
                                const diasTrabajo = formatearDiasDeTrabajo(WorkingDay);
                                const estado = WorkingDirections?.[0]?.state || "No Info";
                                const ciudad = WorkingDirections?.[0]?.city || "No Info";

                                return (
                                    <TarjetaPlomero 
                                        key={id}
                                        nombre={`${first_name} ${last_name}`}
                                        genero={gender}
                                        añosexp={years_experience}
                                        servicios={servicios}
                                        estado={estado}
                                        ciudad={ciudad}
                                        nombrePlomero={username}
                                        numeroWhatsApp={phone}
                                        diasdetrabajo={diasTrabajo}
                                        calificacion={rating}
                                        disponible={available}
                                        profile_picture={profile_picture}
                                    />
                                );
                            })
                        ) : (
                            <p>No hay plomeros disponibles para el estado y municipio seleccionados.</p>
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
}
