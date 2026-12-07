import React from 'react';
import "../styles/nav.css";
import miImagen from "../img/2462982.jpg";

// Recibimos por props (parametros) la sección actual (seccionActiva) y la función para cambiarla (onCambiarSeccion)
function Nav( { seccionActiva, onCambiarSeccion}) {

  // Función que intercepta el clic en cada enlace del menú
  const manejarClick = (e, seccion) => {
    e.preventDefault(); // Evita que el navegador haga scroll o recargue usando el href
    onCambiarSeccion(seccion); // Actualiza el estado en el componente padre (App.js)
  };

  return (
    <nav className="sidebar">
      <img src={miImagen} alt="Logo" />
      <ul>
        <li>
          <a 
            href="#inicio" 
            onClick={(e) => manejarClick(e, 'inicio')}
            // Si esta sección coincide con el estado activo, le aplica la clase CSS 'activo'
            className={seccionActiva === 'inicio' ? 'activo' : ''}
          >
            INICIO
          </a>
        </li>
        <li>
          <a 
            href="#sobre-mi" 
            onClick={(e) => manejarClick(e, 'sobre-mi')}
            className={seccionActiva === 'sobre-mi' ? 'activo' : ''}
          >
            SOBRE MÍ
          </a>
        </li>
        <li>
          <a 
            href="#educacion" 
            onClick={(e) => manejarClick(e, 'educacion')}
            className={seccionActiva === 'educacion' ? 'activo' : ''}
          >
            EDUCACIÓN
          </a>
        </li>
        <li>
          <a 
            href="#proyectos" 
            onClick={(e) => manejarClick(e, 'proyectos')}
            className={seccionActiva === 'proyectos' ? 'activo' : ''}
          >
            PROYECTOS
          </a>
        </li>
        <li>
          <a 
            href="#contacto" 
            onClick={(e) => manejarClick(e, 'contacto')}
            className={seccionActiva === 'contacto' ? 'activo' : ''}
          >
            CONTACTO
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;