import React from 'react';
import "../styles/contacto.css";
import { FaReact } from "react-icons/fa";
import { SiNodedotjs } from "react-icons/si";

function Contacto() {
    return (
        <div className="contacto-seccion">
            <div className="links">
                <div className="link-item">
                    <span className="red-nombre">Email</span>
                    <a href="mailto:tomasjuradoangel@hotmail.com" className="link-url">
                        tomasjuradoangel@hotmail.com
                    </a>
                </div>

                <div className="link-item">
                    <span className="red-nombre">Linkedin</span>
                    <a
                        href="https://www.linkedin.com/in/tomás-angel-jurado-b8b553298"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-url"
                    >
                        Ver perfil en Linkedin
                    </a>
                </div>

                <div className="link-item">
                    <span className="red-nombre">Github</span>
                    <a
                        href="https://github.com/t0my2005"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-url"
                    >
                        Ver perfil en Github
                    </a>
                </div>
            </div>

            <div className="desarrollo">
                <h3 className="titulo">Este sitio esta desarrollado con:</h3>
                <ul className="tecnologias">
                    <li className="react"><FaReact className="icono" color="#61dafb" /> REACT</li>
                    <li className="nodejs"><SiNodedotjs className="icono" color="#339933" /> NODE.JS</li>
                </ul>
            </div>
        </div>
    );
}

export default Contacto;