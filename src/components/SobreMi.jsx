import React from 'react';
import "../styles/sobreMi.css";
import { FaHtml5, FaCss3Alt, FaPython, FaJava, FaGithub } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiNodedotjs } from "react-icons/si";
import { SiMysql, SiMongodb, SiExpress, SiGit } from "react-icons/si";
import { SiApachenetbeanside } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";


function SobreMi() {
    return (
        <div className="hero-sobreMi">
            <h2>Sobre Mí</h2>
            <p>Mi nombre es Tomás Jurado, tengo 21 años y soy un apasionado por la programación. 
                Ingresé a estudiar la Tecnicatura en Programación en 2024, en la Universidad Tecnológica Nacional de Avellaneda, 
                actualmente me encuentro cursando el tramo final de la carrera. 
            </p>

            <button className="boton-cv">
                <a href="/cv-tomas-jurado.pdf" download="Tomas-Jurado-CV.pdf" >
                    Descargar CV
                </a>
            </button>
            
            <h2>Habilidades</h2>
            <h3 className="titulo">LENGUAJES DE PROGRAMACIÓN</h3>
            <ul className="lenguajes">
                <li className="html"><FaHtml5 className="icono"/> HTML5</li>
                <li className="css"><FaCss3Alt className="icono"/> CSS3</li>
                <li className="javascript"><SiJavascript className="icono" color="f7df1e"/> JAVASCRIPT</li>
                <li className="python"><FaPython className="icono"/> PYTHON</li>
                <li className="java"><FaJava className="icono"/> JAVA</li>
            </ul>
            <h3 className="titulo">FRAMEWORKS Y LIBRERÍAS</h3>
            <ul className="frameworks">
                <li className="react"><FaReact className="icono" color="61dafb"/> REACT</li>
                <li className="nodejs"><SiNodedotjs className="icono" color="339933"/> NODE.JS</li>
                <li className="express"><SiExpress className="icono" color="#ffffff"/> EXPRESS.JS</li>
            </ul>
            <h3 className="titulo">BASES DE DATOS</h3>
            <ul className="bases-datos">
                <li className="mysql"><SiMysql className="icono" color="#ffffff"/> MYSQL</li>
                <li className="mongodb"><SiMongodb className="icono" color="#ffffff"/> MONGODB</li>
            </ul>
            <h3 className="titulo">SOFTWARE Y HERRAMIENTAS</h3>
            <ul className="software">
                <li className="github"><FaGithub className="icono"/>GitHub</li>
                <li className="vscode"><VscVscode className="icono" color="#ffffff" /> VS CODE</li>
                <li className="netbeans"><SiApachenetbeanside className="icono" color="#ffffff" /> NETBEANS</li>
            </ul>
           
        </div>
    )
}

export default SobreMi;