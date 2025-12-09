import React, { useState, useContext } from "react";
import Context from "../contexto/Context";
import Notificaciones from "../Components/Notificaciones";

const CambiarFotoPerfil = ({ setUserData }) => {

    const { usuario, token } = useContext(Context); // Obtenemos el usuario y el token del contexto
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [message, setMessage] = useState('');


    const handlePhotoChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validar tipo de archivo
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
        setUploadError("Solo se permiten archivos JPEG, JPG y PNG.");
        return;
    }

    // Validar tamaño de archivo
    if (file.size > 5 * 1024 * 1024) {
        setUploadError("El archivo debe ser menor a 5MB.");
        return;
    }

    setUploading(true);
    setUploadError("");
    setSuccessMessage("");

    try {
        const formData = new FormData();
        formData.append("profile_picture", file);
      formData.append("user_id", usuario.userId); // Usamos el userId directamente desde el contexto

        const response = await fetch(
        "https://mpc.carrizales.dev/api/users/upload-profile-picture",
        {
            method: "POST",
            headers: {
            Authorization: `Bearer ${token}`, // Token desde el contexto
            },
            body: formData,
        }
        );

        if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al subir la foto.");
        }

        const data = await response.json();

      // Actualiza el estado global o local con la nueva foto
        setUserData((prevData) => ({
        ...prevData,
        profile_picture: data.profile_picture,
        }));

        setSuccessMessage("");
        setMessage('success');
        setUploading(false);
    } catch (error) {
        console.error(error);
        setUploadError(error.message);
        setUploading(false);
    }
    };

    return (
    <div className="cambiar-foto-perfil">
        <div className="foto-actual-container"></div>
        <div className="subir-foto-container">
        <label className="subir-foto-label">
            Cambiar Foto
            <input
            type="file"
            accept="image/jpeg,image/jpg,image/png"
            style={{ display: "none" }}
            onChange={handlePhotoChange}
            />
        </label>
        {uploading && <p>Subiendo...</p>}
        {uploadError && <p className="error">{uploadError}</p>}
        <Notificaciones message={message} setMessage={setMessage} />
        {successMessage && <p className="success">{successMessage}</p>}
        </div>
    </div>
    );
};

export default CambiarFotoPerfil;
