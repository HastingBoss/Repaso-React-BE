// ============================================
//  FORMULARIOS CONTROLADOS
// ============================================
// En React sincronizamos los inputs del formulario forzosamente con el estado (useState).

import React, { useState } from 'react';

export const Formularios = () => {
    const [texto, setTexto] = useState("");
    const [comentarios, setComentarios] = useState([]);

    // Actualiza el estado a medida que cambian los caracteres insertados
    const handleInputChange = (e) => {
        setTexto(e.target.value);
    };

    // Previene la recarga por defecto y agrega el texto
    const handleSubmit = (e) => {
        e.preventDefault(); 
        if(texto.trim() === "") return;

        setComentarios([...comentarios, texto]);
        setTexto(""); // limpiamos el input vaciando el estado (y debido al "value", el input queda vacío en la ui)
    };

    return (
        <div>
            <h2>Repaso de Formularios</h2>
            
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={texto}              // Lo atamos forzosamente a la variable state
                    onChange={handleInputChange} // Actualizamos el estado cuando el usuario escribe
                    placeholder="Dejá un comentario..."
                />
                <button type="submit">Enviar</button>
            </form>

            <div style={{ marginTop: '20px' }}>
                <h4>Comentarios escritos ({comentarios.length}):</h4>
                {comentarios.map((c, i) => (
                    <p key={i}> {`>`} {c}</p>
                ))}
            </div>
        </div>
    );
};
