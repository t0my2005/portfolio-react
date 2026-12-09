
import { useState } from 'react';
import './App.css';
import Nav from './components/Nav';
import Main from './components/Main';
import Inicio from './components/Inicio';
import SobreMi from './components/SobreMi';
import Educacion from './components/Educacion';
import Proyectos from './components/Proyectos';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

function App() {
  // Estado que guarda el nombre de la sección visible actualmente (arranca en 'inicio')
  const [seccionActiva, setSeccionActiva] = useState('inicio');

  
  // Diccionario que vincula cada clave de texto con su componente correspondiente
  const secciones = {
    'inicio': <Inicio />,
    'sobre-mi': <SobreMi />,
    'educacion': <Educacion />,
    'proyectos': <Proyectos />,
    'contacto': <Contacto />,
  };
  return (
    <div className="App">
      <Nav 
        seccionActiva={seccionActiva} 
        onCambiarSeccion={setSeccionActiva} 
      />
      
      <Main>
        <section>
          {secciones[seccionActiva]}
        </section>
      </Main>
      <Footer />
    </div>
  );
}


export default App;
