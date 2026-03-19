// ============================================
//  REACT ROUTER DOM
// ============================================
// Sirve para el ruteo interno (simula páginas y URLs distintas pero recarga sólo sus componentes, SPA puro).
// *Aviso*: Esto requiere instalar 'react-router-dom' si es un proyecto real.

import React from 'react';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

/* 
EJEMPLO CON ESTRUCTURA MÍNIMA:
------------------------------------------
<BrowserRouter>
    <nav>
        <Link to="/">Inicio</Link>
        <Link to="/about">Acerca de</Link>
    </nav>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Error404 />} />
    </Routes>
</BrowserRouter>
------------------------------------------
*/

export const ReactRouterDom = () => {
    return (
        <div>
            <h2>Repaso de React Router DOM</h2>
            <p>
                Para configurar el "React Router", siempre vamos a ocupar tres partes principales:
            </p>
            <ul>
                <li><strong>BrowserRouter</strong>: Contenedor global de tu aplicación entera.</li>
                <li><strong>Routes y Route</strong>: Donde indicamos qué componente asociar a cada "URL / Ruta" con la propiedad "element".</li>
                <li><strong>Link o NavLink</strong>: Reemplazan al tag habitual 'a' del HTML, para cambiar de ruta sin recargar el sitio entero.</li>
            </ul>
            <p>
                <i>Nota: Fijate en los comentarios del código para ver una estructura típica de un proyecto implementando React Router.</i>
            </p>
        </div>
    );
};
