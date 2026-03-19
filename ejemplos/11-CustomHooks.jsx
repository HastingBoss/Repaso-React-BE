// ============================================
//  CUSTOM HOOKS (HOOKS PERSONALIZADOS)
// ============================================
// Puedes abstraer lógica en una función externa que emplea otros hooks (useState, useEffect, etc). Deben empezar con 'use'.

import React, { useState } from 'react';

// --- NUESTRO CUSTOM HOOK ---
// Abstrae todo el comportamiento típico de un "contador" para reusarlo donde sea.
function useContador(valorInicial = 0) {
    const [contador, setContador] = useState(valorInicial);

    const incrementar = () => setContador(contador + 1);
    const decrementar = () => setContador(contador - 1);
    const reiniciar = () => setContador(valorInicial);

    // Generalmente retornamos un objeto (o un array) con el estado y los métodos para exportarlo
    return { contador, incrementar, decrementar, reiniciar };
}

export const CustomHooks = () => {
    // Instanciamos el hook. Se crean sus valores de manera totalmente individual para cada desestructuración.
    const { contador: likes, incrementar: addLike } = useContador(100);
    const { contador: points, decrementar: quitarPunto, reiniciar: resetPunto } = useContador(50);

    return (
        <div>
            <h2>Repaso de Custom Hooks</h2>
            
            <p>💖 Likes (usa el custom hook): {likes}</p>
            <button onClick={addLike}>Dar Like</button>

            <p>🏆 Puntos (reutiliza el MISMO hook para otra cosa): {points}</p>
            <button onClick={quitarPunto}>Castigar -1</button>
            <button onClick={resetPunto}>Reset Puntos</button>
        </div>
    );
};
