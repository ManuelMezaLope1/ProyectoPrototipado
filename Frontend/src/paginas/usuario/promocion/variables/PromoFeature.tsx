import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

interface Promo {
    promociones: any;
}

export default function PromoFeature({ promociones }: Promo) {
    return (
        <>
            <article className="grid overflow-hidden lg:grid-cols-[3fr_4fr]">
                <div className="flex flex-col justify-center bg-sara-dark px-8 py-14 text-white md:px-14 lg:px-20">
                    <span className="eyebrow self-start border-white/50 text-white/70">PROMOCIÓN DESTACADA</span>

                    <p className="mt-8 font-display text-[clamp(4.5rem,8vw,7rem)] leading-none">{promociones?.descuento} %</p>
                    <h2 className="mt-4 text-4xl tracking-[-0.01em] md:text-5xl">{promociones?.nombre}</h2>

                    <p className="mt-8 max-w-md text-[14px] leading-7 text-white/80">Renueva tus favoritos de temporada con precios especiales para toda la familia.</p>

                    <Link to={""} className="mt-8 inline-flex items-center justify-center gap-5 self-start bg-sara-blush px-7 py-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-sara-ink">
                        Ver productos
                        <ArrowRight size={18} strokeWidth={1.8} />
                    </Link>

                    <p className="mt-8 text-[16px] text-white/50">Válido desde {promociones?.fechaInicio} hasta {promociones?.fechaFin}</p>
                </div>

                <div className="h-[460px] bg-sara-sand md:h-[600px] lg:h-auto lg:min-h-[640px] xl:min-h-[740px]">
                    <img src={"coleccion/ropa2.webp"} alt={`${promociones?.nombre}`} className="h-full w-full object-cover" />
                </div>
            </article>
        </>
    )
}