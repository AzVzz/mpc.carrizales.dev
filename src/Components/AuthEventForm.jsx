// src/Components/AuthEventForm.jsx
import React, { useContext, useEffect, useState } from 'react';
import Context from "../contexto/Context"; 
import axios from 'axios';

const AuthEventForm = () => {
    const { usuario } = useContext(Context);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [phone, setPhone] = useState('');
    const [plumberId, setPlumberId] = useState(null);

    useEffect(() => {
        if (usuario && usuario.id) {
            setPlumberId(usuario.id);
            console.log("Plumber ID asignado:", usuario.id);
        }
    }, [usuario]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await axios.post('https://mpc.carrizales.dev/api/auth-events/create', { 
                plumber_id: plumberId,
                name, 
                description, 
                phone,

            });
            console.log('Evento de autenticación creado:', response.data);
            
            // Limpiar el campo después del envío
            setName('');
            setDescription('');
            setPhone('');
        } catch (error) {
            console.error('Error al crear el evento de autenticación:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            {/* Nombre del servicio */}
            <label htmlFor="name">Nombre del Servicio:</label>
            <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <label htmlFor="description">Descripción</label>
            <input
                type="text"
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />

            <label htmlFor="phone">Teléfono</label>
            <input
                type="number"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
            />

            <button type="submit">Crear Evento</button>
        </form>
    );
};

export default AuthEventForm;
