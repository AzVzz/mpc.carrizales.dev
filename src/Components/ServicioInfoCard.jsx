import React, { useContext, useEffect, useState } from 'react';
import './ServicioInfoCard.css';
import getUserById from '../dbmpc/Usuarios/GETuser';
import { PUTeventAccept } from '../dbmpc/Events/PUTeventAccept';
import { PUTplumberRating } from '../dbmpc/PlumberRatings/PUTplumberRating';
import { GETplumberRating } from '../dbmpc/PlumberRatings/GETplumberRating'; // Importar la función GET
import Context from '../contexto/Context';

function ServicioInfoCard({ event }) {
    const { rol, usuario } = useContext(Context);
    const [userData, setUserData] = useState({});
    const [verifyClient, setVerifyClient] = useState(event.verify_client);
    const [isUpdating, setIsUpdating] = useState(false);
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [hasRated, setHasRated] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const fetchUserData = async (id) => {
            try {
                const data = await getUserById(id);
                setUserData((prevData) => ({ ...prevData, [id]: data }));
            } catch (err) {
                console.error(err);
            }
        };

        if (event) {
            if (!userData[event.plumber_id]) {
                fetchUserData(event.plumber_id);
            }
            if (!userData[event.client_id]) {
                fetchUserData(event.client_id);
            }
        }
    }, [event, userData]);

      useEffect(() => {
        const fetchRating = async () => {
            try {
                const plumberId = event.plumber_id;
                const authEventId = event.id;
                let clientId;
    
                if (rol === 'cliente') {
                    clientId = usuario?.userId; // Cliente: usamos el ID del usuario actual
                } else if (rol === 'plomero') {
                    clientId = event.client_id; // Plomero: usamos el ID del cliente asociado al evento
                }
    
                const data = await GETplumberRating(plumberId, clientId, authEventId);
                if (data) {
                    setRating(data.rating);
                    setFeedback(data.feedback);
                    setHasRated(true);
                } else {
                    setHasRated(false);
                }
            } catch (error) {
                console.error('Error al obtener la calificación:', error);
            }
        };
    
        // Si el servicio ha sido aceptado y el rol es cliente o plomero, obtenemos la calificación
        if (verifyClient === 1 && (rol === 'cliente' || rol === 'plomero')) {
            fetchRating();
        }
    }, [event, usuario, verifyClient, rol]);

    const handleAccept = async () => {
        if (isUpdating) return;
        setIsUpdating(true);
        try {
            await PUTeventAccept(event.id, 1);
            setVerifyClient(1);
            alert('Servicio aceptado exitosamente.');
        } catch (error) {
            alert(`Error al aceptar el servicio: ${error.message}`);
        } finally {
            setIsUpdating(false);
        }
    };

    const handleReject = async () => {
        if (isUpdating) return;
        setIsUpdating(true);
        try {
            await PUTeventAccept(event.id, -1);
            setVerifyClient(-1);
            alert('Servicio rechazado.');
        } catch (error) {
            alert(`Error al rechazar el servicio: ${error.message}`);
        } finally {
            setIsUpdating(false);
        }
    };

    const handleRatingSubmit = async (e) => {
        e.preventDefault();
        if (isUpdating) return;
        if (rating < 1 || rating > 5) {
            setErrorMessage('Por favor, selecciona una calificación entre 1 y 5 estrellas.');
            return;
        }
        setIsUpdating(true);
        setErrorMessage('');
        setSuccessMessage('');
        try {
            const clientId = usuario?.userId;
            const plumberId = event.plumber_id;
            const authEventId = event.id;

            await PUTplumberRating(plumberId, clientId, authEventId, rating, feedback);
            setHasRated(true);
            setSuccessMessage('¡Calificación enviada exitosamente!');
        } catch (error) {
            setErrorMessage(`Error al enviar la calificación: ${error.message}`);
        } finally {
            setIsUpdating(false);
        }
    };

    if (!event) return <p>No hay información del evento</p>;

    return (
        <div className="info-card">
            <div className="info-card-header">
                <img
                    src="https://st2.depositphotos.com/3895623/5589/v/450/depositphotos_55896913-stock-illustration-usershirt.jpg"
                    className="info-card-avatar"
                    alt="Avatar"
                />
                <div className="info-card-header-content">
                    <p className="info-card-name">
                        {userData[event.plumber_id]?.username || 'Cargando...'}
                    </p>
                    <p className="info-card-date">
                        Fecha: {new Date(event.created_at).toLocaleDateString()}
                    </p>
                </div>
                <div className="info-card-rating">
                    <span>★</span>(
                    {typeof userData[event.plumber_id]?.plumber?.rating === 'number'
                        ? userData[event.plumber_id].plumber.rating.toFixed(1)
                        : 'N/A'}
                    )
                </div>
            </div>

            <hr className="custom-divider" />

            <h2>{event.name}</h2>

            <h3 className="info-card-title">Servicios realizados:</h3>
            <div className="info-card-services">
                <p>{event.services}</p>
            </div>

            <h3 className="info-card-section-title">Descripción:</h3>
            <textarea
                className="info-card-textarea"
                placeholder="Ninguna"
                value={event.description}
                readOnly
            ></textarea>

            <h3 className="info-card-section-title">Evidencia fotográfica:</h3>
            <div className="info-card-evidence">
                {event.evidence_photo == null ? (
                    <p>Sin evidencias</p>
                ) : (
                    <div className="info-card-evidence-btn">
                        Foto evidencia 1<p>ver</p>
                    </div>
                )}
            </div>

            <hr className="custom-divider" />

            {verifyClient === 0 ? (
                <>
                    {rol === 'admin' || rol === 'plomero' ? (
                        <>
                            <p>Espere a que el cliente responda la solicitud.</p>
                            <button>Editar</button>
                        </>
                    ) : (
                        <div className="confirm-service">
                            <button onClick={handleAccept} disabled={isUpdating}>
                                {isUpdating ? 'Aceptando...' : 'Aceptar'}
                            </button>
                            <button
                                className="rechazar"
                                onClick={handleReject}
                                disabled={isUpdating}
                            >
                                {isUpdating ? 'Rechazando...' : 'Rechazar'}
                            </button>
                        </div>
                    )}
                </>
            ) : verifyClient === 1 ? (
                <>
                    {rol === 'cliente' ? (
                        <>
                            {!hasRated ? (
                                <>
                                    <h3 className="info-card-section-title">Calificación para el plomero:</h3>
                                    {successMessage && <p className="success-message">{successMessage}</p>}
                                    {errorMessage && <p className="error-message">{errorMessage}</p>}
                                    <form onSubmit={handleRatingSubmit}>
                                        <div className="rating-input">
                                            <label htmlFor="rating">Calificación:</label>
                                            <div className="stars">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <span
                                                        key={star}
                                                        className={`star ${star <= rating ? 'filled' : ''}`}
                                                        onClick={() => setRating(star)}
                                                    >
                                                        ★
                                                    </span>
                                                ))}
                                                <span className="rating-number">{rating}</span>
                                            </div>
                                        </div>

                                        <div className="feedback-input">
                                            <label htmlFor="feedback">Comentarios:</label>
                                            <textarea
                                                id="feedback"
                                                className="info-card-textarea"
                                                placeholder="Escribe tus comentarios aquí."
                                                value={feedback}
                                                onChange={(e) => setFeedback(e.target.value)}
                                                required
                                            ></textarea>
                                        </div>

                                        <button type="submit" disabled={isUpdating}>
                                            {isUpdating ? 'Enviando...' : 'Enviar'}
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <>
                                    <h3 className="info-card-section-title">Calificación enviada:</h3>
                                    <div className="info-card-rating-stars">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <span
                                                key={star}
                                                className={`star ${star <= rating ? 'filled' : 'empty'}`}
                                            >
                                                ★
                                            </span>
                                        ))}
                                        <span className="rating-number">{rating}</span>
                                    </div>
                                    <p>Comentarios: {feedback}</p>
                                </>
                            )}
                        </>
                    ) : rol === 'plomero' ? (
                        <>
                            <h3 className="info-card-section-title">Calificación del cliente:</h3>
                            {hasRated ? (
                                <>
                                    <div className="info-card-rating-stars">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <span
                                                key={star}
                                                className={`star ${star <= rating ? 'filled' : 'empty'}`}
                                            >
                                                ★
                                            </span>
                                        ))}
                                        <span className="rating-number">{rating}</span>
                                    </div>
                                    <p>Comentarios: {feedback}</p>
                                </>
                            ) : (
                                <p>Aún no tienes una calificación para este servicio.</p>
                            )}
                        </>
                    ) : (
                        <p>Rol no reconocido.</p>
                    )}
                </>
            ) : (
                <p>Servicio rechazado.</p>
            )}
        </div>
    );
}

export default ServicioInfoCard;
