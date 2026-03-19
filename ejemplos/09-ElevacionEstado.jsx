// ============================================
//  ELEVACIÓN DEL ESTADO (LIFTING STATE UP)
// ============================================
// Cuando dos componentes hermanos deben compartir el mismo dato, llevamos el estado hacia su padre común.

import React, { useState } from 'react';

// Hijo 1: Generador
const CajaA = ({ onSumar }) => {
    return (
        <div style={{ border: '2px dashed blue', padding: '10px' }}>
            <p>Yo no guardo el estado, pero aviso al padre:</p>
            <button onClick={onSumar}>Sumar al Global +</button>
        </div>
    );
};

// Hijo 2: Lector
const CajaB = ({ conteoBase }) => {
    return (
        <div style={{ border: '2px dashed red', padding: '10px' }}>
            <p>Display Global Lector: <strong>{conteoBase}</strong></p>
        </div>
    );
};

export const ElevacionEstado = () => {
    // --- ESTADO EN EL PADRE ---
    const [global, setGlobal] = useState(0);

    const ejecutarSumaGlobal = () => setGlobal(global + 1);

    return (
        <div>
            <h2>Repaso de Elevación de Estado</h2>
            <p>El estado reside aquí. Paso referencias a los hijos.</p>
            <div style={{ display: 'flex', gap: '10px' }}>
                {/* Por un lado tiramos una funcion por parametros para que se cambie algo */}
                <CajaA onSumar={ejecutarSumaGlobal} />
                {/* Por el otro enviamos el valor que un componente desea saber o renderizar */}
                <CajaB conteoBase={global} />
            </div>
        </div>
    );
};
