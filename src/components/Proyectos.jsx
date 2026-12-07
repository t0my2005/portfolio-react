import React from 'react';
import "../styles/proyectos.css";
import miImagen from "../img/ecomerce.jpg";

function Proyectos() {
  return (
    <div className="proyectos-wrapper">
      <div className="contenedor-proyectos">
        <article className="tarjeta-proyecto">
          <img
            src={miImagen}
            alt="E-Commerce Web Application"
            className="tarjeta-proyecto__img"
          />

          <div className="tarjeta-proyecto__contenido">
            <h3 className="tarjeta-proyecto__titulo">E-Commerce Web Application</h3>
            <p className="tarjeta-proyecto__descripcion">
              Aplicación web desarrollada para gestionar catálogo y compra de productos.
            </p>

            <ul className="tarjeta-proyecto__tecnologias">
              <li>HTML5</li>
              <li>CSS3</li>
              <li>JavaScript</li>
              <li>Node.js</li>
              <li>SQL</li>
            </ul>

            <div className="tarjeta-proyecto__enlaces">
              <a
                href="https://github.com/t0my2005/INTEGRADORJS2026"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
             
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default Proyectos;