// src/components/InformacionGeneralPerfil.jsx
import React, { useState, useContext } from 'react';
import Context from '../contexto/Context';
import './InformacionGeneralPerfil.css';
import { useNavigate } from 'react-router-dom';

const InformacionGeneralPerfil = ({ userData, setUserData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUserData, setEditedUserData] = useState({ ...userData });
  const { usuario, deslogearse, logeado } = useContext(Context);
  const navegacion = useNavigate();

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelClick = () => {
    setEditedUserData({ ...userData }); // Resetear los cambios
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDirectionChange = (e) => {
    const { name, value } = e.target;
    setEditedUserData((prevData) => ({
      ...prevData,
      direction: {
        ...prevData.direction,
        [name]: value,
      },
    }));
  };

  const handleSaveClick = () => {
    // Enviar los datos actualizados al backend
    fetch(`https://mpc.carrizales.dev/api/auth/update-profile/${userData.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${usuario.token}`,
      },
      body: JSON.stringify(editedUserData),
    })
      .then((response) => response.json())
      .then((data) => {
        setUserData(data.user);
        setIsEditing(false);
      })
      .catch((error) => {
        console.error('Error al actualizar el perfil:', error);
      });
  };

  
  const logout = () => {
    deslogearse();
    navegacion('/principal', { replace: true });
  };

  return (
    <div className="card-perfil-campos-plomero">
      <div className="card-header-perfil-campos-plomero">
        <h2 className="card-title-perfil-campos-plomero">Información General</h2>
        {isEditing ? (
          <>
            <button onClick={handleSaveClick}>Guardar</button>
            <button onClick={handleCancelClick}>Cancelar</button>
          </>
        ) : (
          <button style={{display: "none"}}onClick={handleEditClick}>Editar</button>
        )}
      </div>
      <div className="card-content-perfil-campos-plomero">
        {/* Nombre de usuario */}
        <div className="field">
          <label className="field-label">Usuario:</label>
          <div className="field-value">
            {isEditing ? (
              <input
                type="text"
                name="username"
                value={editedUserData.username}
                onChange={handleInputChange}
              />
            ) : (
              <span className="field-text">{userData.username}</span>
            )}
          </div>
        </div>

        {/* Teléfono */}
        <div className="field">
          <label className="field-label">Teléfono:</label>
          <div className="field-value">
            {isEditing ? (
              <input
                type="text"
                name="phone"
                value={editedUserData.phone}
                onChange={handleInputChange}
              />
            ) : (
              <span className="field-text">{userData.phone}</span>
            )}
          </div>
        </div>

        {/* Dirección */}
        <div className="field">
          <label className="field-label">Dirección:</label>
          <ul className="list">
            <li className="list-item">
              <label>Código Postal:</label>
              {isEditing ? (
                <input
                  type="text"
                  name="postal_code"
                  value={editedUserData.direction.postal_code}
                  onChange={handleDirectionChange}
                />
              ) : (
                <span className="list-text">{userData.direction.postal_code}</span>
              )}
            </li>
            <li className="list-item">
              <label>Colonia:</label>
              {isEditing ? (
                <input
                  type="text"
                  name="neighborhood"
                  value={editedUserData.direction.neighborhood}
                  onChange={handleDirectionChange}
                />
              ) : (
                <span className="list-text">{userData.direction.neighborhood}</span>
              )}
            </li>
            <li className="list-item">
              <label>Estado:</label>
              {isEditing ? (
                <input
                  type="text"
                  name="state"
                  value={editedUserData.direction.state}
                  onChange={handleDirectionChange}
                />
              ) : (
                <span className="list-text">{userData.direction.state}</span>
              )}
            </li>
            <li className="list-item">
              <label>Ciudad:</label>
              {isEditing ? (
                <input
                  type="text"
                  name="city"
                  value={editedUserData.direction.city}
                  onChange={handleDirectionChange}
                />
              ) : (
                <span className="list-text">{userData.direction.city}</span>
              )}
            </li>
          </ul>
          <div>
            <button
                className="botonRojoOscuro"
                style={{ display: logeado ? "" : "none" }}
                onClick={logout}
            >
                Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InformacionGeneralPerfil;
