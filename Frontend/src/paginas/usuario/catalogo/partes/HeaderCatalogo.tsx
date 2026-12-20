import { Link } from "react-router";
import { SORT_OPTIONS } from "../variable/ProductVariable";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

interface OpcionInterfaz{
    opcion: string;
    setOpcion: React.Dispatch<React.SetStateAction<any>>;
}

export default function HeaderCatalogo({opcion, setOpcion}: OpcionInterfaz) {
    const elegirOpcion=(opcion: any)=>{
        setOpcion(opcion);
    }

    return (
        <>
            <nav aria-label="Ruta" className="pt-12 text-[11px] text-sara-stone">
                <Link to="/" className="hover:text-sara-ink">
                    Inicio
                </Link>
                <span className="mx-3">/</span>
                <span className="font-medium text-sara-ink">Catálogo</span>
            </nav>

            <header className="mt-14">
                <span className="eyebrow">Colección 2026</span>
                <h1 className="mt-6 text-6xl tracking-[-0.03em] md:text-7xl">
                    Catálogo
                </h1>
                <div className="mt-8 flex items-end justify-between gap-4">
                    <p className="text-[14px] text-sara-stone">
                        Prendas y calzado pensados para acompañarte todos los días.
                    </p>

                    <p className="shrink-0 text-[11px] text-sara-stone" aria-live="polite">
                        8 productos
                    </p>
                </div>
            </header>

            <div className="mt-8 flex items-center justify-between border-y border-sara-line py-5">
                <button
                    type="button"
                    className="flex items-center gap-2 text-[12px] font-semibold lg:hidden">
                    <SlidersHorizontal size={16} /> Filtros
                </button>

                <label className="ml-auto flex items-center gap-3 text-xs text-sara-stone">
                    <span className="whitespace-nowrap">Ordenar por:</span>

                    <span className="relative">
                        <select onChange={(e)=>elegirOpcion(e.target.value)} className="cursor-pointer appearance-none min-w-[150px] border border-sara-line bg-sara-cream px-4 py-2.5 pr-10 text-xs font-medium text-sara-ink outline-none transition-all duration-200 hover:border-sara-brown focus:border-sara-brown focus:ring-1 focus:ring-sara-brown/20">
                            {SORT_OPTIONS.map((o) => (
                                <option key={o.id} value={o.id}>
                                    {o.label}
                                </option>
                            ))}
                        </select>

                        <ChevronDown size={15} strokeWidth={1.5} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sara-stone"/>
                    </span>
                </label>
            </div>
        </>
    )
}