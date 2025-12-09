import React, { useEffect, useState } from 'react';
import './ServicioCard.css';
import getUserById from '../dbmpc/Usuarios/GETuser';
import GETevent from '../dbmpc/Events/GETevent';

function ServicioCard({ setShowServiceInfo, userId, onSelectEvent }) {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userData, setUserData] = useState({});

    // Función para obtener eventos
    useEffect(() => {
        if (userId) {
            const fetchEvents = async () => {
                try {
                    const data = await GETevent(userId); // Llamamos a la función GETevent
                    setEvents(data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setLoading(false);
                }
            };

            fetchEvents();
        }
    }, [userId]);

    // Función para obtener datos de usuario (plumber_id o client_id)
    const fetchUserData = async (id) => {
        try {
            const data = await getUserById(id);
            setUserData((prevData) => ({ ...prevData, [id]: data }));
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        events.forEach((event) => {
            if (!userData[event.plumber_id]) {
                fetchUserData(event.plumber_id);
            }
            if (!userData[event.client_id]) {
                fetchUserData(event.client_id);
            }
        });
    }, [events, userData]);

    if (loading) return <p>Cargando eventos...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="servicios-container">
            {events.map((event) => (
                <div key={event.id} className="servicio-card">
                    <div className="servicio-info">
                        <div className="servicio-fecha-evento">
                            <div className="servicio-header">
                                <h2>{event.name}</h2>
                                <p className="con">con:</p>
                            </div>
                            <div className="fecha-y-evento">
                                <p className="fecha">{new Date(event.created_at).toLocaleDateString()}</p>
                                <div className="estatus-evento">
                                    <span className={`estatus-texto ${event.verify_client === 1 ? 'aprobado' : event.verify_client === -1 ? 'rechazado' : 'pendiente'}`}>
                                        {event.verify_client === 1 ? 'Aprobado' : event.verify_client === -1 ? 'Rechazado' : 'Pendiente'}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="nombre-plomero-container">
                            {userId === event.plumber_id ? (
                                <p className="usuario-nombre">
                                    {userData[event.client_id]?.username || 'Cargando...'}
                                </p>
                            ) : (
                                <p className="usuario-nombre">
                                    {userData[event.plumber_id]?.username || 'Cargando...'}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="contenedor-button-vermas">
                        <button
                            onClick={() => {
                                setShowServiceInfo(true);
                                onSelectEvent(event);
                            }}
                            className="ver-mas-btn"
                        >
                            ver más
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ServicioCard;
