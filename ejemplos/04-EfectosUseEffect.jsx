// ============================================
//  EFECTOS - USEEFFECT
// ============================================
// Ejecuta código paralelo al renderizado. Sirve para peticiones HTTP, timers, suscripciones.

import React, { useState, useEffect } from 'react';

export const EfectosUseEffect = () => {
    const [info, setInfo] = useState([]);
    const [cargando, setCargando] = useState(true);

    // --- EFECTO DE MONTAJE (Array dependencia vacío) ---
    useEffect(() => {
        // Se ejecuta ¡una ÚNICA VEZ! cuando el componente entra en pantalla
        console.log("Componente montado. Simulando API...");
        
        setTimeout(() => {
            setInfo(["Item 1", "Item 2", "Item 3"]);
            setCargando(false);
        }, 2000);

        // Opcionalmente: podemos retornar un "cleanup" (función de limpieza)
        return () => {
            console.log("Componente desmontado (limpieza).");
        };
    }, []); // Array vacío significa "sólo al montar"

    // --- EFECTO CON DEPENDENCIAS ---
    // useEffect(() => { console.log('El estado info cambió') }, [info]);

    return (
        <div>
            <h2>Repaso de Efectos (useEffect)</h2>
            {cargando ? <p>Cargando datos...</p> : (
                <ul>
                    {info.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            )}
        </div>
    );
};
