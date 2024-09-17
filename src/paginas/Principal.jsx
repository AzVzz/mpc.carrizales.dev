import React, { useContext, useEffect, useState } from 'react'
import Context from '../contexto/Context'
import Plomeros from './Plomeros'
import '../styles/pages/principal.css'

export default function Principal() {

  const { rol } = useContext(Context);
  const [servicios, setServicios] = useState([]);

  useEffect(() => {
    const fetchServicios = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/servicios/obtener-servicios');
        const data = await response.json();
        setServicios(data);
      } catch (error) {
        console.error('Error al obtener los servicios:', error);
      }
    };

    fetchServicios();
  }, []);

  // Función para mezclar el array (Fisher-Yates shuffle)
  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  // Mezclar los servicios y seleccionar los primeros 6
  const serviciosAleatorios = shuffleArray([...servicios]).slice(0, 6);

  return (
    <>
      <div className="page-container">
        {/*
        {rol === 'admin' && <p>Bienvenido Admin</p>}   
        {rol === 'cliente' && <p>Bienvenido Cliente</p>}   
        {rol === 'plomero' && <p>Bienvenido Plomero</p>}
        */}
        <section className="servicios-plomeria"> {/* Section 1 */}
          <div className="contenedor-plomeria"> {/* Div Contiene Div1(Titulo) y Div2(Foto) */}
            <div className="texto-plomeria"> {/* Titulo */}
              <h2>Servicios de Plomería Confiables</h2>
              <p>
                En Aplomex, nos enorgullecemos de brindar servicios de plomería de alta calidad a nuestros clientes. 
                Nuestro equipo de plomeros certificados está listo para atender todas sus necesidades de plomería, 
                desde reparaciones de emergencia hasta instalaciones completas.
              </p>
              <button className="btn-contactar-plomero">Contactar un Plomero</button> {/* Agregar icono de teléfono */}
            </div>
            <div className="imagen-plomeria"> {/* Foto */}
              <img className="principal-imagen-1" src='https://images.pexels.com/photos/2486168/pexels-photo-2486168.jpeg?cs=srgb&dl=pexels-rpnickson-2486168.jpg&fm=jpg'/>
            </div>
          </div>
        </section> {/* section 1 */}

        <section className="nuestros-servicios"> {/* Section 2 */}
          <div className="page-container">
            <h2>Algunos de nuestros servicios</h2>
            <div className="servicios-grid">
              {serviciosAleatorios.map(servicio => (
                <div className="servicio" key={servicio._id}>
                  <h3>{servicio.nombre}</h3>
                  <p>{servicio.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section> {/* section 2 */}

        <section className="acerca-de-nosotros"> {/* Section 3 */}
          <div className="texto-nosotros">
            <p>
              Directorio de miembros certificados la unión nacional de instaladores
              hidrosanitarios APLOMEX con el fin de acercar los servicios de plomeria
              profesionales a los usuarios de las instalaciones hidráulicas y sanitarias
              en México.
            </p>
          </div>
          <div className="imagen-nosotros">
            <img src='Images/fontanero-que-hace-muestra-aceptable-768x1062.jpg'/>
          </div>
        </section> {/* section 3 */}

        <section className="problemas-plomeria"> {/* Section 4 */}
          <div className="page-container">
            <h2>¿Tienes problemas de plomería?</h2>
            <p>
              No dejes que eso arruine tu día. Con MiPlomeroCertificado APLOMEX, encontrar
              al plomero que necesitas es fácil y rápido. Cualquiera que sea tu problema estamos
              aquí para ayudarte a resolverlo.
            </p>
            <button>Contacta tu plomero ideal</button>
          </div>
        </section> {/* section 4 */}

      </div>
    </>
  )
}
