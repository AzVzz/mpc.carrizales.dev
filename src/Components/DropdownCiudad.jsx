// components/DropdownCiudad.jsx
import React from 'react';

export default function DropdownCiudad({ selectedCity, handleCityChange, ciudadesNuevoLeon }) {
    return (
        <div>
            <label>Selecciona la ciudad:</label>
            <select 
                value={selectedCity} 
                onChange={handleCityChange}
            >
                <option value="">Selecciona una ciudad</option>
                {ciudadesNuevoLeon.map((ciudad, index) => (
                    <option key={index} value={ciudad}>{ciudad}</option>
                ))}
            </select>

            
        </div>
    );
}
