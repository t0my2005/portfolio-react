import React from 'react';
import "../styles/main.css";



function Main({ children}) {
    return (
        <div className="main">
            {children}
        </div>
    );
}

export default Main;