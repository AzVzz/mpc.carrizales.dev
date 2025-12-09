import { useEffect, useState } from 'react';
import '../../styles/pages/datacrud.css'
import PlomerosCRUD from './PlomerosCRUD'
import ServiciosCRUD from './ServiciosCRUD'
import ClientesCRUD from './ClientesCRUD';
import WrenchIcon from '../../iconos/WrenchIcon';

const DataCRUD = () => {

  const [activeComponent, setActiveComponent] = useState(() => {
    const savedComponent = localStorage.getItem('activeComponent');
    console.log('Componente guardado:', savedComponent); // <-- Verificar el valor guardado
    return savedComponent || 'plomeros';
  });

  useEffect(() => {
    localStorage.setItem('activeComponent', activeComponent);
  }, [activeComponent]);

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
                <button onClick={showServicios}><WrenchIcon />Servicios</button>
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