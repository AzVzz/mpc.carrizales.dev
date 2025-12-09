import { useEffect, useState, useContext } from "react";
import { ServiciosFiltro } from "../paginas/ServiciosFiltro";
import ServicioCard from "./ServicioCard";
import ServicioInfoCard from "./ServicioInfoCard";
import Context from "../contexto/Context"; // Importamos el contexto para acceder al usuario

const HistorialServiciosCompletados = () => {
    const { usuario, rol } = useContext(Context); // Obtenemos el usuario desde el contexto
    const [userId, setUserId] = useState(null); // Estado para almacenar el ID del plomero
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [selectedServices, setSelectedServices] = useState([]);
    const [showServiceInfo, setShowServiceInfo] = useState(false);
    const [serviceName, setServiceName] = useState("");
    const [description, setDescription] = useState("");
    const [clientPhone, setClientPhone] = useState("");
    const [selectedEvent, setSelectedEvent] = useState(null);

    useEffect(() => {
        // Obtener el plumberId del contexto o de localStorage si no está en el contexto
        const idFromContext = usuario?.userId;
        const idFromStorage = localStorage.getItem("userId");
        setUserId(idFromContext || idFromStorage);
    }, [usuario]);

    const handleServicesChange = (selected) => {
        setSelectedServices(selected);
    };

    useEffect(() => {
        const textarea = document.getElementById("services-textarea");
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    }, [selectedServices]);

    const toggleFormulario = () => {
        setMostrarFormulario(!mostrarFormulario);
    };

    // Función para manejar el envío del formulario
    const handleSubmit = () => {
        const formData = {
            plumber_id: userId,
            name: serviceName,
            phone: clientPhone,
            services: selectedServices.join(", "),
            description,
            evidence_photo: null,
            verify_client: 0, // Asegúrate de que esto sea consistente con tu lógica
        };
        console.log("Datos del formulario enviados:", formData);

        fetch('https://mpc.carrizales.dev/api/auth-events/create', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
            .then(response => response.json())
            .then(data => {
                console.log("Respuesta del servidor:", data);
                // Opcional: refrescar la lista de eventos o limpiar el formulario
                // Por ejemplo, podrías resetear los estados:
                setServiceName("");
                setClientPhone("");
                setDescription("");
                setSelectedServices([]);
                setMostrarFormulario(false);
            })
            .catch(error => console.error("Error al enviar el formulario:", error));
    };

    return (
        <div className="card-perfil-campos-plomero" style={{ position: "relative" }}>
            <div className="card-header-perfil-campos-plomero">
                <h2 className="card-title-perfil-campos-plomero">Historial de servicios</h2>
                {(rol === 'admin' || rol === 'plomero') && (
                    <button onClick={toggleFormulario}>Agregar</button>
                )}
            </div>

            {mostrarFormulario && (
                <div className="agregar-servicio-realizado">
                    <h3>Formulario de servicios:</h3>

                    {/* Campo para el nombre del servicio */}
                    <p style={{ color: "black" }}>Nombre del servicio:</p>
                    <label className="label">
                        <input
                            type="text"
                            placeholder="Escribe el nombre del servicio, e.g., Limpieza de albercas"
                            className="input"
                            value={serviceName}
                            onChange={(e) => setServiceName(e.target.value)}
                        />
                    </label>

                    <p style={{ color: "black" }}>Servicios realizados:</p>
                    <label className="label">
                        <textarea
                            id="services-textarea"
                            value={selectedServices.join(", ")}
                            placeholder="Selecciona el servicio realizado en la parte inferior."
                            className="textarea"
                            readOnly
                        />
                    </label>

                    <ServiciosFiltro onChange={handleServicesChange} titulo="Selecciona servicio(s) realizado(s) aquí" />

                    <p style={{ color: "black" }}>Descripción:</p>
                    <label className="label">
                        <textarea
                            placeholder="Descripción del servicio realizado."
                            className="textarea"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </label>

                    <p style={{ color: "black" }}>Teléfono cliente:</p>
                    <label className="label">
                        <input
                            type="text"
                            placeholder="Ingresa el teléfono con el que el cliente está registrado en la página"
                            className="input"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                        />
                    </label>

                    <button onClick={handleSubmit}>Enviar</button>
                </div>
            )}

            <div className="card-content-perfil-campos-plomero">
                <h3>Servicios finalizados:</h3>
                <ServicioCard
                    setShowServiceInfo={setShowServiceInfo}
                    userId={userId}
                    onSelectEvent={setSelectedEvent}
                />
            </div>

            {showServiceInfo && selectedEvent && (
                <div className="service-info-overlay">
                    <div className="service-info-content">
                        <button
                            className="info-card-close"
                            onClick={() => setShowServiceInfo(false)}
                        >
                            x
                        </button>
                        <ServicioInfoCard event={selectedEvent} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default HistorialServiciosCompletados;
