import React, { useContext, useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Context from '../contexto/Context';
import GETservices from '../dbmpc/Servicios/GETservices';
import '../styles/pages/principal.css';

export default function Principal() {
  const { rol, token } = useContext(Context);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  // Cargar servicios al montar el componente
  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      const { services: data, error: fetchError } = await GETservices();
      setServices(data);
      setError(fetchError);
      setLoading(false);
    };

    fetchServices();
  }, []);

  // Lógica para desplazar a la sección correspondiente al cargar el componente o cambiar la ubicación
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  // Función para mezclar el array (Fisher-Yates shuffle)
  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  // Mezclar los servicios y seleccionar los primeros 6
  const serviciosAleatorios = shuffleArray([...services]).slice(0, 6);

  // Manejo de carga y error
  if (loading) return <p>Cargando servicios...</p>;
  if (error) return <p>Error al cargar servicios: {error}</p>;

  return (
    <>
      <div className="page-container">
        {/* Section 1 */}
        <section className="servicios-plomeria"> 
          <div className="contenedor-plomeria-imagen"> {/* Contenedor que incluye imagen y texto */}
            <img className="principal-imagen-1" src='../images/Plomero-Página-Principal.jpg' alt='ImagenPaginaPrincipal' style={{ transform: 'scaleX(-1)' }}/>

            {/* Texto posicionado sobre la imagen */}
            <div className="texto-superpuesto">
              <h2>Servicios de Plomería Confiables</h2>
              <p>
                En Aplomex, nos enorgullecemos de brindar servicios de plomería de alta calidad a nuestros clientes. 
                Nuestro equipo de plomeros certificados está listo para atender todas sus necesidades de plomería, 
                desde reparaciones de emergencia hasta instalaciones completas.
              </p>
              <NavLink to="/plomeros">
              <button className="btn-contactar-plomero">Contactar un Plomero</button>
              </NavLink>
            </div>
          </div>
        </section> 
        {/* section 1 */}

        {/* Section 2 */}
        <section className="nuestros-servicios"> 
          <div className="page-container">
            <h2>Algunos de nuestros servicios</h2>
            <div className="servicios-grid">
              {serviciosAleatorios.map(servicio => (
                <div className="servicio" key={servicio.id}>
                  <h3>{servicio.name}</h3>
                  <p>{servicio.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section> 
        {/* section 2 */}

        {/* Section 3 */}
        <section id="nosotros" className="acerca-de-nosotros"> 
          <div className="texto-nosotros">
            <p>
              Directorio de miembros certificados la unión nacional de instaladores
              hidrosanitarios APLOMEX con el fin de acercar los servicios de plomeria
              profesionales a los usuarios de las instalaciones hidráulicas y sanitarias
              en México.
            </p>
          </div>
          <div className="imagen-nosotros">
          <img src='../images/fontanero-que-hace-muestra-aceptable-768x1062.jpg' alt='fontanero' />
          </div>
        </section> 
        {/* section 3 */}

        {/* Section 4 */}
        <section className="problemas-plomeria"> 
          <div className="page-container">
            <h2>¿Tienes problemas de plomería?</h2>
            <p>
              No dejes que eso arruine tu día. Con MiPlomeroCertificado APLOMEX, encontrar
              al plomero que necesitas es fácil y rápido. Cualquiera que sea tu problema estamos
              aquí para ayudarte a resolverlo.
            </p>
            <NavLink to="/plomeros">
              <button>Contacta tu plomero ideal</button>
            </NavLink>
          </div>
        </section> 
        {/* section 4 */}

        {/* section 5 */}
        <section id="contacto" className="contacto-bienvenida"> 
          <div className="page-container">
            <div className="grid-contacto-bienvenida">
              <div className="cuadro-bienvenida">
                <h3>¡Bienvenidos!</h3>
                <p>Somos la página con directorio oficial de plomeros certificados en tu zona y a tu servicio. Somos miembros de la Unión Nacional de Instaladores Hidrosanitarios AC-APLOMEX "La asociación de los plomeros y las plomeras de México"</p>
              </div>
              <div className="cuadro-contacto">
                <h3>Contáctanos</h3>
                <p>Unión Nacional de Instaladores Hidrosanitarios AC-APLOMEX</p>
                <p>Idelfonso Vázquez 1207, Col. Francisco I. Madero, 64560 Monterrey, N.L</p>
                <p><strong>Tels.</strong></p>
                <p>8136743068</p>
                <p>8136743069</p>
              </div>
            </div>
          </div>
        </section>
        {/* section 5 */}

      </div>
    </>
  );
}
