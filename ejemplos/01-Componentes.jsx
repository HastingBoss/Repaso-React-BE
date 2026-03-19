// ============================================
//  COMPONENTES EN REACT
// ============================================
// Los componentes son funciones que devuelven JSX (código que parece HTML pero es código JS).

import React from 'react';

// --- COMPONENTE FUNCIONAL ---
// La forma moderna y estándar de crear componentes.
export const Componentes = () => {
    return (
        <div>
            <h2>Repaso de Componentes</h2>
            <p>Este es un componente funcional tradicional.</p>
        </div>
    );
};

// --- COMPONENTE TIPO FLECHA (Corto) ---
export const Saludo = () => <h3>¡Hola mundo en React!</h3>;

// --- EXPORTAR MÚLTIPLES ---
// Podes exportar tantos componentes como quieras para usarlos en otro archivo.
export const AppPrincipal = () => {
    return (
        <main>
            <h1>Mi primera App</h1>
            {/* Usando otros componentes dentro de este */}
            <Saludo />
            <Componentes />
        </main>
    );
};
