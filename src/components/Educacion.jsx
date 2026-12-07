import React from 'react';
import "../styles/educacion.css";
import { FaMicrophone, FaCode, FaMicrochip, FaHeadset } from 'react-icons/fa';

function Educacion() {
    return (
        <div className="educacion-seccion">
            <div className="educacion-container">
                <h2>Educación</h2>
                <ul className="titulos">
                    <li>
                        <FaMicrophone /> BACHILLER EN COMUNICACIONES
                        <p className="descripcion">Colegio Cervantes | 2018 - 2023</p>
                        
                    </li>
                    
                    <li>
                        <FaCode /> TECNICATURA EN PROGRAMACIÓN
                        <p className="descripcion">Universidad Tecnológica Nacional | 2024 - 2027</p>
                    </li>
                    <li>
                        <FaMicrochip /> TÉCNICO EN COMPUTACIÓN
                        <p className="descripcion">Universidad Tecnológica Nacional | 2023 - 2024</p>
                      
           
                    </li>
                </ul>

                <h2>Experiencia Laboral</h2>
                <ul className="experiencia">
                    <li>
                        Asesor de Atención al Cliente – Empresas
                        <p className="descripcion">Personal / Cat Technologies | 2026 Febrero - Agosto</p>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default Educacion;