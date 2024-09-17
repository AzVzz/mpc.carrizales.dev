import { useState } from 'react';
import '../../styles/pages/datacrud.css'
import PlomerosCRUD from './PlomerosCRUD'
import ServiciosCRUD from './ServiciosCRUD'
import ClientesCRUD from './ClientesCRUD';

const DataCRUD = () => {

  const [activeComponent, setActiveComponent] = useState('plomeros'); // 'plomeros' o 'servicios'

  const showPlomeros = () => {
    setActiveComponent('plomeros');
  };

  const showServicios = () => {
    setActiveComponent('servicios');
  };

  const showClientes = () => {
    setActiveComponent('clientes')
  }
  return (
    <>
        <div className="ContenedorPrincipal">
          <div className="DataCRUD-Wrapper">
            <div className="ZonaBotones">
                <button onClick={showPlomeros}>Plomeros</button>
                <button onClick={showServicios}>Servicios</button>
                <button onClick={showClientes}>Clientes</button>
            </div>
            <div className="ZonaTablas">
              {activeComponent === 'servicios' && <ServiciosCRUD />}
              {activeComponent === 'plomeros' && <PlomerosCRUD />}
              {activeComponent === 'clientes' && <ClientesCRUD />}
            </div>
          </div>
        </div>
    </>
  )
}

export default DataCRUD