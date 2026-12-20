import { useEffect, useState } from "react";
import type { ColeccionInterfaz } from "../../../../servicios/colecciones/interfaz/ColeccionInterfaz";
import ColeccionRow from "../variable/ColeccionRow";
import { obtenerColeccion } from "../../../../servicios/colecciones/ColeccionServicio";

export default function FilasColeccion() {
    const [colecciones, setColecciones] = useState<ColeccionInterfaz[]>([]);

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [dataColecciones] = await Promise.all([
                    obtenerColeccion(),
                ]);

                setColecciones(dataColecciones.slice(1,4));
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        }

        cargarDatos();
    }, []);

    return (
        <>
            <div className="page-container xl:px-[236px]">
                <div className="mt-20 space-y-20 md:mt-28 md:space-y-28">
                    {colecciones.map((c, i) => (
                        <ColeccionRow key={c.id} collection={c} reverse={i % 2 === 1} />
                    ))}
                </div>
            </div>
        </>
    )
}