// ============================================
//  MANEJADORES DE EVENTOS
// ============================================
// Controlamos clicks, tipeo en inputs, etc. Van siempre en camelCase (ej: onClick, onChange).

import React from 'react';

export const ManejadoresEventos = () => {

    // --- MANEJO DE CLICK ---
    const handleClick = (e) => {
        console.log("Botón clickeado!", e); // 'e' es el evento que entrega React
        alert("¡Hola!");
    };

    // --- MANEJO CON PARÁMETROS ---
    // Si la función requiere parámetros, se empaqueta en una arrow function en el JSX.
    const saludar = (nombre) => {
        alert(`Buenas, ${nombre}!`);
    };

    return (
        <div>
            <h2>Repaso de Eventos</h2>
            
            {/* Función referenciada (NO EJECUTADA acá adentro con paréntesis) */}
            <button onClick={handleClick}>Clickeame</button>

            {/* Función anónima para pasar parámetros de forma diferida */}
            <button onClick={() => saludar("Martín")}>Saludar a Martín</button>
            
            <br/><br/>

            {/* Evento onChange y onCopy */}
            <input 
                type="text" 
                placeholder="Tratá de copiar esto" 
                onCopy={(e) => alert('No se puede copiar!')}
            />
        </div>
    );
};
