// ============================================
//  CONTEXT API Y USECONTEXT
// ============================================
// Forma nativa de evitar el 'Prop Drilling' pasando estados globalmente a todos los niveles por debajo del Provider.

import React, { createContext, useContext, useState } from 'react';

// 1. CREAMOS EL CONTEXTO
export const PreferenciasContext = createContext();

// 2. CREAMOS EL COMPONENTE INTERMEDIO (que consume el valor sin hacer drilling)
const ComponenteMuyProfundo = () => {
    // 4. USAMOS EL VALOR GUARDADO EN EL CONTEXT
    const { temaGlobal, setTemaGlobal } = useContext(PreferenciasContext);

    return (
        <div style={{ background: temaGlobal === 'oscuro' ? '#333' : '#FFF', color: temaGlobal === 'oscuro' ? '#FFF' : '#333', padding: '10px' }}>
            <p>Tema actual: {temaGlobal}</p>
            <button onClick={() => setTemaGlobal(temaGlobal === 'oscuro' ? 'claro' : 'oscuro')}>
                Cambiar de tema
            </button>
        </div>
    );
};

// 3. ARMAMOS EL PROVIDER PRINCIPAL
export const ContextAPI = () => {
    const [temaGlobal, setTemaGlobal] = useState('claro');

    return (
        // Envolvemos a los componentes con el .Provider para inyectar este valor hacia abajo globalmente
        <PreferenciasContext.Provider value={{ temaGlobal, setTemaGlobal }}>
            <div>
                <h2>Repaso de Context API</h2>
                <hr />
                {/* Puede estar muy anidado y no requiere props intermedias */}
                <ComponenteMuyProfundo />
            </div>
        </PreferenciasContext.Provider>
    );
};
