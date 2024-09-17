import { useEffect, useState } from 'react'
import { TarjetaPlomero } from './TarjetaPlomero.jsx'
import plomeros2 from '../datos/data.jsx';

export default function Plomeros() {

    const [plomeros, setPlomeros] = useState([]);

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

    const formatWorkDays = (days) => {
        if (days.length === 0) return "NoInfo";

        const dayIndices = {
            'Lun': 1,
            'Mar': 2,
            'Mie': 3,
            'Jue': 4,
            'Vie': 5,
            'Sab': 6,
            'Dom': 7
        };

        // Convertir días a índices
        const indices = days.map(day => dayIndices[day]).sort((a, b) => a - b);

        if (indices.length === 1) {
            return days[0];
        }

        // Identificar si los días son consecutivos
        let consecutive = true;
        for (let i = 1; i < indices.length; i++) {
            if (indices[i] !== indices[i - 1] + 1) {
                consecutive = false;
                break;
            }
        }

        if (consecutive) {
            return `${days[0]} - ${days[days.length - 1]}`;
        } else {
            return `${days[0]}, ${days[1]}, ...`;
        }
    }

    return (
    <div className="ContenedorPrincipal">
        <section className="ZonaTarjetas">
            {plomeros.map(plomero => {
                const {
                    name = "NoInfo",
                    gender = "NoInfo",
                    yearsExperience = null,
                    services = "NoInfo",
                    state = "NoInfo",
                    city = "NoInfo",
                    username = "No-Info",
                    numeroWhatsApp = "NoInfo",
                    workDays = [],
                    calification = 0,
                    disponible = false,
                } = plomero;

                const formattedWorkDays = formatWorkDays(workDays);
                let formattedServices = services.join(', ');
                if (services.length > 3) {
                    formattedServices = `${services.slice(0, 3).join(', ')}...`;
                }

                return (
                    <TarjetaPlomero 
                        key={username}
                        nombre={name}
                        genero={gender}
                        añosexp={yearsExperience}
                        servicios={formattedServices}
                        estado={state}
                        ciudad={city}
                        nombrePlomero={username}
                        numeroWhatsApp={numeroWhatsApp}
                        diasdetrabajo={formattedWorkDays}
                        calificacion={calification}
                        disponible={disponible}
                    />
                );
            })}
        </section>
    </div>
  )
}
