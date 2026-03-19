// ============================================
//  RENDERIZADO CONDICIONAL
// ============================================
// Basamos lo que se muestra en un estado booleano o condiciones de variables.

import React, { useState } from 'react';

export const RenderizadoCondicional = () => {
    const [logueado, setLogueado] = useState(false);

    // Un renderizado temprano con if tradicional (Afuera del return principal):
    // if (algunErrorGlobal) return <h2>Ocurrió un error general!</h2>;

    return (
        <div>
            <h2>Repaso de Renderizado Condicional</h2>

            {/* 1. OPERADOR TERNARIO (si es verdadero ? hace esto : sino esto) */}
            {logueado ? (
                <div style={{ background: 'lightgreen', padding: '10px' }}>
                    <p>¡Bienvenido, usuario de confianza!</p>
                    <button onClick={() => setLogueado(false)}>Cerrar Sesión</button>
                </div>
            ) : (
                <div style={{ background: 'lightcoral', padding: '10px' }}>
                    <p>No estás identificado.</p>
                    <button onClick={() => setLogueado(true)}>Iniciar Sesión</button>
                </div>
            )}

            <hr />

            {/* 2. OPERADOR AND LÓGICO (&&) */}
            {/* Si lo de la izquierda es TRUE, entonces mostrará lo de la derecha. */}
            {logueado && <p>🔑 Tienes acceso a esta ruta privada secreta.</p>}
        </div>
    );
};
