
import { Link } from "react-router";
import { X, Minus, Plus } from "lucide-react";
import { formatPrice } from "../../catalogo/variable/ProductVariable";
import type { CarroCompleto } from "../../../../servicios/carro/interfaz/CarroInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export interface CartProduct extends CarroCompleto {
    qty: number;
}

interface CartLineProps {
    line: CartProduct;
    onRemove: () => void;
    onQty: (qty: number) => void;
}

export default function CartLine({
    line,
    onRemove,
    onQty
}: CartLineProps) {

    const imagenPrincipal = line.imagenes
        ? line.imagenes
            .split(",")
            .map((imagen) => imagen.trim())
            .filter(Boolean)[0]
        : "";

    const imagenUrl = imagenPrincipal
        ? imagenPrincipal.startsWith("http")
            ? imagenPrincipal
            : `${API_URL}${imagenPrincipal}`
        : "";

    const stock = Number(line.cantidad ?? 0);

    return (
        <li className="flex gap-5 py-6 sm:gap-8">
            <Link to={`/catalogo/producto/${line.id}`} className="h-36 w-28 shrink-0 overflow-hidden bg-sara-sand sm:h-40 sm:w-32">
                {imagenUrl ? (
                    <img src={imagenUrl} alt={line.nombre} className="h-full w-full object-cover"/>
                ) : (
                    <div className="flex h-full items-center justify-center text-xs text-sara-stone">
                        Sin imagen
                    </div>
                )}
            </Link>

            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">

                    <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-sara-brown">
                            {line.categoria} · {line.coleccion}
                        </p>

                        <Link to={`/catalogo/producto/${line.id}`} className="mt-1 block text-2xl leading-tight">
                            {line.nombre}
                        </Link>

                        <p className="mt-2 text-[12px] text-sara-stone">
                            {line.material}
                        </p>

                        <p className="mt-2 text-[12px] text-sara-stone">
                            Tallas: {line.tallasSeleccionadas}
                        </p>

                        <p className="mt-2 text-[12px] text-sara-stone">
                            Colores: {line.coloresSeleccionados}
                        </p>
                    </div>

                    <button type="button" onClick={onRemove} aria-label={`Quitar ${line.nombre}`} className="text-sara-stone hover:text-sara-ink">
                        <X size={20} strokeWidth={1.5} />
                    </button>
                </div>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
                    <div className="flex shrink-0 items-center border border-sara-line" role="group" aria-label="Cantidad">
                        <button type="button" className="flex h-10 w-12 items-center justify-center disabled:opacity-30" onClick={() => onQty(line.qty - 1)} disabled={line.qty <= 1 || stock === 0} aria-label="Disminuir cantidad">
                            <Minus size={16} strokeWidth={1.6} />
                        </button>

                        <span className="w-8 text-center text-[13px]" aria-live="polite">
                            {line.qty}
                        </span>

                        <button type="button" className="flex h-10 w-12 items-center justify-center disabled:opacity-30" onClick={() => onQty(line.qty + 1)} disabled={line.qty >= stock || stock === 0} aria-label="Aumentar cantidad">
                            <Plus size={16} strokeWidth={1.6} />
                        </button>
                    </div>

                    <p className="text-[16px]">
                        {formatPrice(line.precioVenta)}
                    </p>
                </div>
            </div>
        </li>
    );
}