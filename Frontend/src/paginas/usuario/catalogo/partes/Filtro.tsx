import { useEffect, useState } from "react";
import type { CategoriaInterfaz } from "../../../../servicios/categorias/interfaz/CategoriaInterfaz";
import type { TallaInterfaz } from "../../../../servicios/tallas/interfaz/TallaInterfaz";
import { obtenerCategorias } from "../../../../servicios/categorias/CategoriaServicio";
import { obtenerTallasPorTipo } from "../../../../servicios/tallas/TallaServicio";
import { Shirt, SportShoe } from "lucide-react";
import type { ColorInterfaz } from "../../../../servicios/colores/interfaz/ColorInterfaz";
import { obtenerColores } from "../../../../servicios/colores/ColorServicio";

type Seccion = "ropa" | "calzado";

const opciones = [
    {
        id: "ropa",
        nombre: "Ropa",
        icono: Shirt,
        descripcion: "Tallas de Ropa disponible.",
    },
    {
        id: "calzado",
        nombre: "Calzado",
        icono: SportShoe,
        descripcion: "Tallas de Calzado disponible.",
    }
] as const;

export interface ProductFilters {
    categories: string[];
    sizes: string[];
    maxPrice: number;
}

interface FiltroProps {
    categoriasSeleccionadas: string[];
    tallasSeleccionadas: string[];
    precioMaximo: number;
    precioTope: number;

    filters: ProductFilters;
    setFilters: React.Dispatch<React.SetStateAction<ProductFilters>>;

    onCategoriaChange: (categoria: string) => void;
    onTallaChange: (talla: string) => void;
    onPrecioChange: (precio: number) => void;
    onReset: () => void;
}

export default function Filtro({ categoriasSeleccionadas, tallasSeleccionadas, precioMaximo, precioTope, onCategoriaChange, onTallaChange, onPrecioChange, onReset }: FiltroProps) {
    const [seccion, setSeccion] = useState<Seccion>("ropa");

    const [categorias, setCategorias] = useState<CategoriaInterfaz[]>([]);
    const [tallasRopa, setTallasRopa] = useState<TallaInterfaz[]>([]);
    const [tallasCalzado, setTallasCalzado] = useState<TallaInterfaz[]>([]);
    const [colores, setColores] = useState<ColorInterfaz[]>([]);

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [dataCategorias, dataColores] = await Promise.all([
                    obtenerCategorias(),
                    obtenerColores()
                ]);

                setCategorias(dataCategorias);
                setColores(dataColores);

                const datosRopa = await obtenerTallasPorTipo("Ropa");
                setTallasRopa(datosRopa);

                const datosCalzado = await obtenerTallasPorTipo("Calzado");
                setTallasCalzado(datosCalzado);
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        }

        cargarDatos();
    }, []);

    return (
        <>
            <aside aria-label="Filtros">
                <div className="mb-5 flex items-center justify-between pb-1">
                    <h2 className="text-[24px]">Filtros</h2>
                    <button type="button" onClick={onReset} className="border-b border-sara-line text-[11px] text-sara-stone">
                        Restablecer
                    </button>
                </div>

                <section title="Categorías">
                    <ul className="space-y-3.5">
                        {categorias.map((c) => (
                            <li key={c.id}>
                                <label className="flex cursor-pointer items-center gap-3 text-[12px]">
                                    <input type="checkbox" checked={categoriasSeleccionadas?.includes(c.nombre)} onChange={() => onCategoriaChange(c.nombre)} className="h-4 w-4 accent-black" />
                                    <span className="flex-1">{c.nombre}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </section>
                <br />
                <hr className="border-sara-line" />
                <br />
                <section title="Tallas">
                    <div className="flex items-center justify-center flex-wrap gap-3 border-b border-sara-line pb-4">
                        {opciones.map((opcion) => {
                            const Icon = opcion.icono;
                            const activo = seccion === opcion.id;

                            return (
                                <button key={opcion.id} type="button" onClick={() => setSeccion(opcion.id)}
                                    className={`flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${activo
                                        ? "bg-sara-ink text-white"
                                        : "border border-sara-line text-sara-stone hover:bg-sara-sand"
                                        }`}>
                                    <Icon size={17} />
                                    {opcion.nombre}
                                </button>
                            );
                        })}
                    </div>

                    {seccion === "ropa" ? (
                        <div className="grid grid-cols-4 gap-px">
                            {tallasRopa.map((s) => (
                                <button key={s.id} type="button" onClick={() => onTallaChange(s.talla)}
                                    className={`h-14 border text-[11px] transition duration-300 ${tallasSeleccionadas?.includes(s.talla)
                                        ? "border-sara-ink bg-sara-ink text-white"
                                        : "border-sara-line hover:border-sara-ink"
                                        }`}>
                                    {s.talla}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-4 gap-px">
                            {tallasCalzado.map((s) => (
                                <button key={s.id} type="button" onClick={() => onTallaChange(s.talla)}
                                    className={`h-14 border text-[11px] transition duration-300 ${tallasSeleccionadas?.includes(s.talla)
                                        ? "border-sara-ink bg-sara-ink text-white"
                                        : "border-sara-line hover:border-sara-ink"
                                        }`}>
                                    {s.talla}
                                </button>
                            ))}
                        </div>
                    )}
                </section>
                <br />
                <hr className="border-sara-line" />
                <br />
                <section title="Colores">
                    <ul className="grid grid-cols-2 gap-y-4">
                        {colores.map((c) => {
                            return (
                                <li key={c.id}>
                                    <button type="button" className="flex items-center gap-3 text-[11px] text-sara-stone">
                                        <span className={`h-5 w-5 rounded-full border border-sara-line`} style={{ backgroundColor: c.hex }} />
                                        <span className={'text-sara-ink'}>{c.nombre}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </section>
                <br />
                <hr className="border-sara-line" />
                <br />
                <section title="Rango de precios">
                    <input type="range" min={0}max={precioTope} step={1}value={precioMaximo} onChange={(e) => onPrecioChange(Number(e.target.value))}
                        aria-label="Precio máximo" className="w-full accent-black"/>

                    <div className="mt-4 flex justify-between text-[11px]">
                        <span>S/ 0.00</span>
                        <span className="font-semibold">
                            Hasta S/ {Number(precioMaximo).toFixed(2)}
                        </span>
                    </div>
                </section>
            </aside>
        </>
    )
}