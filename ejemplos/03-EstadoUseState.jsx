// ============================================
//  ESTADO CON USESTATE
// ============================================
// Nos permite guardar datos variables que, al cambiar, vuelven a renderizar (pintar) el componente.

import React, { useState } from 'react';

export const EstadoUseState = () => {
    // Se declara un estado inicial (0). Devuelve la variable y la función para cambiarlo.
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        // Nunca se hace: contador = contador + 1. SIEMPRE usar setContador()
        setContador(contador + 1);
    };

    const decrementar = () => {
        setContador(prev => prev - 1); // Usando callback basado en el valor previo
    };

    return (
        <div>
            <h2>Repaso de Estado (useState)</h2>
            <p>El contador vale: {contador}</p>
            
            <button onClick={decrementar}>Restar -1</button>
            <button onClick={incrementar}>Sumar +1</button>
            <button onClick={() => setContador(0)}>Resetear</button>
        </div>
    );
};
