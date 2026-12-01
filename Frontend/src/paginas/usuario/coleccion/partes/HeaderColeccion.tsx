import { Link } from "react-router";
import { COLLECTIONS_INTRO } from "../variable/CollectionVariable";
import { useEffect, useState } from "react";
import type { ColeccionInterfaz } from "../../../../servicios/colecciones/interfaz/ColeccionInterfaz";
import { obtenerColeccion } from "../../../../servicios/colecciones/ColeccionServicio";
import ColectionFeature from "../variable/ColeccionFeature";

export default function HeaderColeccion() {
    const [colecciones, setColecciones] = useState<ColeccionInterfaz[]>([]);

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [dataColecciones] = await Promise.all([
                    obtenerColeccion(),
                ]);

                setColecciones(dataColecciones);
                const coleccion = colecciones[0];
                console.log(coleccion)
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        }

        cargarDatos();
    }, []);

    return (
        <>
            <div className="page-container">
                <nav aria-label="Ruta" className="pt-12 text-[11px] text-sara-stone">
                    <Link to="/" className="hover:text-sara-ink">
                        Inicio
                    </Link>
                    <span className="mx-3">/</span>
                    <span className="font-medium text-sara-ink">Colecciones</span>
                </nav>

                <header className="mx-auto mt-14 max-w-[900px] text-center">
                    <span className="eyebrow">{COLLECTIONS_INTRO.eyebrow}</span>
                    <h1 className="mt-6 text-5xl tracking-[-0.03em] md:text-7xl">{COLLECTIONS_INTRO.title}</h1>
                    <p className="mx-auto mt-8 max-w-[760px] text-[15px] leading-8 text-sara-stone">
                        {COLLECTIONS_INTRO.text}
                    </p>
                </header>

                {colecciones && (
                    <div className="mt-16 md:mt-20">
                        <ColectionFeature collection={colecciones} />
                    </div>
                )}
            </div>
        </>
    )
}