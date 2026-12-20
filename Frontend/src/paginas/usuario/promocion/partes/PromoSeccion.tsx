import { useEffect, useState } from "react";
import PromoCard from "../variables/PromoCard";
import { PROMOS_SECTION, PROMOTIONS } from "../variables/PromotionVariable";
import type { PromocionInterfaz } from "../../../../servicios/promociones/interfaz/PromocionInterfaz";
import { obtenerPromociones } from "../../../../servicios/promociones/PromocionServicio";

export default function PromoSeccion() {
    const [promociones, setPromociones] = useState<PromocionInterfaz[]>([]);
    const [promocion, setPromocion]=useState<PromocionInterfaz>();

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [dataPromociones] = await Promise.all([
                    obtenerPromociones(),
                ]);

                setPromociones(dataPromociones.slice(1,4));
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        }

        cargarDatos();
    }, []);

    return (
        <>
            <div className="page-container xl:px-[236px]">
                <section className="mt-24 md:mt-32" aria-labelledby="promos-title">
                    <span className="eyebrow">{PROMOS_SECTION.eyebrow}</span>
                    <h2 id="promos-title" className="mt-4 text-4xl tracking-[-0.02em] md:text-5xl">
                        {PROMOS_SECTION.title}
                    </h2>

                    <div className="mt-12 grid divide-y divide-sara-line border-y border-sara-line md:grid-cols-3 md:divide-y-0">
                        {promociones.map((promo) => (
                            <PromoCard key={promo.id} promo={promo} />
                        ))}
                    </div>
                </section>
            </div>
        </>
    )
}