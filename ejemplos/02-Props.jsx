// ============================================
//  PROPS (PROPIEDADES)
// ============================================
// Las props son datos que pasamos "hacia abajo", de padres a hijos. Son inmutables en el hijo.

import React from 'react';

// --- COMPONENTE CON PROPS (Por destructuring) ---
export const TarjetaUsuario = ({ nombre, edad, rol = "Invitado" }) => {
    // Si no mandan 'rol', tomará el valor por defecto: "Invitado".
    return (
        <div style={{ border: '1px solid gray', padding: '10px', margin: '5px' }}>
            <h3>Usuario: {nombre}</h3>
            <p>Edad: {edad} años</p>
            <p>Rol: {rol}</p>
        </div>
    );
};

// --- COMPONENTE PADRE ---
export const Props = () => {
    return (
        <div>
            <h2>Repaso de Props</h2>
            
            {/* Pasando las props requeridas al componente hijo */}
            <TarjetaUsuario nombre="Lucas" edad={25} rol="Admin" />
            <TarjetaUsuario nombre="Ana" edad={30} />
            <TarjetaUsuario nombre="Juan" edad={19} rol="Moderador" />
        </div>
    );
};
