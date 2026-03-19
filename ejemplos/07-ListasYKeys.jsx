// ============================================
//  LISTAS Y KEYS
// ============================================
// En React armamos listas iterando un array usando el método .map().

import React, { useState } from 'react';

export const ListasYKeys = () => {
    // Simulamos que recibimos de una base de datos
    const [usuarios] = useState([
        { id: 101, nombre: "Marta", rol: "Editor" },
        { id: 102, nombre: "Pepe", rol: "Admin" },
        { id: 103, nombre: "Luciana", rol: "Usuario" }
    ]);

    return (
        <div>
            <h2>Repaso de Listas y Keys</h2>

            <ul>
                {/* --- RENDERIZANDO CON MAP --- */}
                {/* Ojo: el atributo 'key' es obligatorio en el elemento de más arriba del map */}
                {usuarios.map(user => (
                    // La key ayuda a React a identificar qué item cambió, se agregó o eliminó rápidamente
                    <li key={user.id}>
                        <strong>{user.nombre}</strong> — Rol: {user.rol}
                    </li>
                ))}
            </ul>
        </div>
    );
};
