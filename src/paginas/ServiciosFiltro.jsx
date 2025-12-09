import { useEffect, useState } from 'react';
import '../styles/components/ServiciosFiltro.css';
import GETservices from '../dbmpc/Servicios/GETservices'; // Importa GETservices

export function ServiciosFiltro({ onChange, titulo }) {
    const [services, setServices] = useState([]);
    const [selectedServices, setSelectedServices] = useState([]);
    const [error, setError] = useState(null);
    const [isOpen, setIsOpen] = useState(false); // Estado para controlar el dropdown en móviles

    useEffect(() => {
        const fetchServices = async () => {
            const { services: fetchedServices, error } = await GETservices();
            if (error) {
                setError(error);
                console.error(error);
            } else {
                setServices(fetchedServices);
            }
        };

        fetchServices();
    }, []);

    const handleCheckboxChange = (event) => {
        const { value, checked } = event.target;
        let updatedSelectedServices;

        if (checked) {
            updatedSelectedServices = [...selectedServices, value];
        } else {
            updatedSelectedServices = selectedServices.filter(service => service !== value);
        }

        setSelectedServices(updatedSelectedServices);
        onChange(updatedSelectedServices); // Comunicar la selección al componente padre
    };

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    if (error) return <p>Error al cargar servicios: {error}</p>;

    return (
        <div className={`servicios-filtro ${isOpen ? 'open' : ''}`}>
            {/* Encabezado que actúa como botón en móviles */}
            <h3 onClick={toggleDropdown}>{titulo}</h3>
            
            {/* Lista de checkboxes, oculta inicialmente en móviles */}
            <form>
                {services.map(service => (
                    <div key={service.id} className="service-item">
                        <input
                            type="checkbox"
                            id={`service-${service.id}`}
                            value={service.name}
                            onChange={handleCheckboxChange}
                        />
                        <label htmlFor={`service-${service.id}`}>{service.name}</label>
                    </div>
                ))}
            </form>
        </div>
    );
}
