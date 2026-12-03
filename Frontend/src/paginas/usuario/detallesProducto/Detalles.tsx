import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { obtenerProductoCompletoPorId } from "../../../servicios/productos/ProductoServicio";
import type { ProductoCompleto } from "../../../servicios/productos/interfaz/ProductoInterfaz";
import Accordion from "../../../componentes/extra/Accordion";
import GuiaTalla from "./variables/GuiaTalla";
import { ArrowLeft, ArrowRight, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { formatPrice } from "./variables/DetallesVariable";
import Swal from "sweetalert2";
import { obtenerPerfil } from "../../../servicios/auth/UsuarioServicio";
import { eliminarFavorito, registrarFavorito, verificarFavorito } from "../../../servicios/favoritos/FavoritosServicio";
import { registrarCarro } from "../../../servicios/carro/CarroServicio";

export default function Detalles() {
    const { id } = useParams();

    const [usuario, setUsuario] = useState<any>(null);
    const [producto, setProducto] = useState<ProductoCompleto>();
    const [guideOpen, setGuideOpen] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [qty, setQty] = useState(1);
    const [imageIndex, setImageIndex] = useState(0);

    const [fav, setFav] = useState();
    const [verificar, setVerificar] = useState<ProductoCompleto[]>([]);

    const [sizes, setSizes] = useState<string[]>([]);
    const [colors, setColors] = useState<string[]>([]);

    useEffect(() => {
        async function cargarDatos() {
            try {
                if (id !== null || id !== undefined) {
                    const dataProducto = await obtenerProductoCompletoPorId(Number(id));
                    setProducto(dataProducto)
                }
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        }

        async function cargarVerificarFavorito() {
            try {
                const dataUsuario = await obtenerPerfil();
                setUsuario(dataUsuario);

                const dataFavorito = await verificarFavorito(dataUsuario.id, id);

                setVerificar(dataFavorito);
                setFav(dataFavorito.length > 0);
            } catch (error) {
                console.error("Error al verificar favorito:", error);
                setVerificar([]);
                setFav(false);
            }
        }

        cargarDatos();
        cargarVerificarFavorito();
    }, []);

    const API_URL = import.meta.env.VITE_API_URL;

    const imagenesProducto = producto?.imagenes
        ? producto.imagenes
            .split(",")
            .map((imagen: string) => imagen.trim())
            .filter(Boolean)
            .map((imagen: string) =>
                imagen.startsWith("http")
                    ? imagen
                    : `${API_URL}${imagen}`
            )
        : [];

    const tallasProducto = producto?.tallas
        ? producto.tallas.split(",").map((talla: string) => talla.trim())
        : [];

    const coloresProducto = producto?.colores
        ? producto.colores.split(",").map((color: string) => color.trim())
        : [];

    const coloresIdsProducto = producto?.coloresIds
        ? producto.coloresIds.split(",").map((id: string) => Number(id.trim()))
        : [];

    const coloresHexsProducto = producto?.hexs
        ? producto.hexs.split(",").map((hex: string) => hex.trim())
        : [];

    const colores = coloresProducto.map((nombre, index) => ({
        id: coloresIdsProducto[index],
        nombre,
        hex: coloresHexsProducto[index]
    }));

    const stock = Number(producto?.cantidad ?? 0);

    const imagenPrincipal = imagenesProducto[imageIndex] ?? imagenesProducto[0] ?? "";

    const hacerFavorito = async (idProductoFavorito: number) => {
        setFav((prev) => !prev);

        if (!fav) {
            try {
                await registrarFavorito({
                    usuarioId: usuario?.id,
                    productoId: idProductoFavorito
                });

            } catch (error) {
                Swal.fire({
                    title: "Oops...",
                    icon: "error",
                    text: "Error al registrar el favorito:" + error,
                    timer: 1000
                });

                alert(
                    error instanceof Error
                        ? error.message
                        : 'No se pudo registrar el favorito.'
                );
            }
        } else {
            await eliminarFavorito(idProductoFavorito);
        }
    }

    const toggleSize = (talla: string) => {
        setSizes((prev) =>
            prev.includes(talla)
                ? prev.filter((t) => t !== talla)
                : [...prev, talla]
        );
    };

    const toggleColor = (color: string) => {
        setColors((prev) =>
            prev.includes(color)
                ? prev.filter((t) => t !== color)
                : [...prev, color]
        );
    };

    const tallasString = sizes.join(", ");
    const coloresString = colors.join(", ");

    const agregarCarro = async (idProductoCarro: number) => {
        console.log(idProductoCarro)
        console.log("Tallas: " + tallasString)
        console.log("Colores: " + coloresString)

        if(tallasString.length===0){
            Swal.fire({
                title: "Oops...",
                icon: "warning",
                text: "Elija una talla"
            });
            return;
        } else if(coloresString.length===0){
            Swal.fire({
                title: "Oops...",
                icon: "warning",
                text: "Elija un color"
            });
            return;
        }
        
        try {
            await registrarCarro({
                usuarioId: usuario?.id,
                productoId: idProductoCarro,
                tallasSeleccionadas: tallasString,
                coloresSeleccionados: coloresString
            });

            Swal.fire({
                title: "Felicidades",
                icon: "success",
                text: "Se añadió al carro",
                timer: 1000,
                showConfirmButton: false
            });

        } catch (error) {
            Swal.fire({
                title: "Oops...",
                icon: "error",
                text: "Error al registrar el carro:" + error,
                timer: 1000
            });

            alert(
                error instanceof Error
                    ? error.message
                    : 'No se pudo registrar el carro.'
            );
        }
    }

    return (
        <>
            <div className="page-container pb-24">
                <Link to="/catalogo" className="mt-12 inline-flex items-center gap-3 text-[12px] font-semibold hover:text-sara-brown">
                    <ArrowLeft size={18} strokeWidth={1.6} /> Volver al catálogo
                </Link>

                <div className="mt-14 grid gap-10 lg:grid-cols-[1.24fr_1fr] lg:gap-20">
                    <div className="flex flex-col-reverse gap-4 md:flex-row md:items-start md:gap-4">
                        <div className="flex gap-3 md:w-[104px] md:shrink-0 md:flex-col md:gap-4">
                            {imagenesProducto.map((src, i) => (
                                <button key={i} type="button" aria-label={`Ver imagen ${i + 1}`} onClick={() => setImageIndex(i)}
                                    aria-label={`Ver imagen ${i + 1}`} aria-current={i === imageIndex}
                                    className={`aspect-[4/5] w-20 overflow-hidden border md:w-full ${i === imageIndex ? 'border-sara-ink' : 'border-transparent opacity-80 hover:opacity-100'}`}>
                                    <img src={src} alt={`${producto?.nombre} - imagen ${i + 1}`} className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>

                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-sara-sand">
                            {imagenPrincipal && (
                                <img src={imagenPrincipal} alt={producto?.nombre} className="h-full w-full object-cover" />
                            )}

                            <button type="button" onClick={() => hacerFavorito(producto?.id)} aria-pressed={fav} aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
                                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 transition-transform hover:scale-105">
                                <Heart size={20} strokeWidth={1.6} className={`transition-colors duration-200 ${fav ? "fill-black text-black" : "fill-white text-black"}`} />
                            </button>
                        </div>
                    </div>

                    <div className="lg:pt-8">
                        <span className="eyebrow font-semibold">
                            {producto?.categoria} · {producto?.coleccion}
                        </span>

                        <h1 className="mt-6 text-5xl leading-[1.05] tracking-[-0.02em] md:text-6xl">
                            {producto?.nombre}
                        </h1>

                        <p className="mt-8 flex flex-wrap items-baseline gap-3 text-[22px] font-light">
                            {formatPrice(producto?.precioVenta)}
                        </p>

                        <p className="mt-10 max-w-xl text-[15px] leading-8 text-sara-stone">
                            {producto?.descripcion}
                        </p>

                        <hr className="mt-10 border-sara-line" />

                        <div className="mt-10">
                            <div className="flex items-center justify-between">
                                <h2 className="font-sans text-[13px] font-semibold">
                                    Selecciona tu talla
                                </h2>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-4">
                                {tallasProducto.map((talla) => (
                                    <button key={talla} type="button" onClick={() => toggleSize(talla)} aria-pressed={sizes.includes(talla)}
                                        className={`h-[53px] w-[64px] border text-[12px] ${sizes.includes(talla)
                                            ? "border-sara-ink bg-sara-dark text-white"
                                            : "border-sara-line hover:border-sara-ink"
                                            }`}>
                                        {talla}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-10 flex items-start gap-4 bg-sara-mist px-6 py-6">
                            <div className="flex items-center justify-between">
                                <h2 className="font-sans text-[13px] font-semibold">
                                    Selecciona el color
                                </h2>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                                {colores.map((color) => (
                                    <div key={color.id} className="m-1 flex flex-col items-center">
                                        <button type="button" onClick={() => toggleColor(color.nombre)} aria-pressed={colors.includes(color.nombre)}
                                            className={`flex h-[46px] w-[46px] items-center justify-center rounded-full border ${colors.includes(color.nombre)
                                                    ? "border-sara-ink"
                                                    : "border-transparent"
                                                }`}>
                                            <span className="h-[34px] w-[34px] rounded-full border border-sara-line" style={{ backgroundColor: color.hex }}/>
                                        </button>

                                        <span className="text-xs text-sara-stone">
                                            {color.nombre}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex items-stretch gap-3">
                            <button type="button" onClick={() => agregarCarro(producto?.id)} disabled={stock === 0} className="btn-primary flex-1 py-6">
                                {stock === 0 ? "Agotado" : (
                                    <>
                                        <ShoppingBag size={18} strokeWidth={1.6} /> Agregar al carrito
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Feedback */}
                        {feedback && (
                            <p role="status"
                                className={`mt-5 text-center text-[12px] ${feedback.type === "error"
                                    ? "text-red-700"
                                    : "text-green-700"
                                    }`}>
                                {feedback.text}{" "}

                                {feedback.type === "ok" && (
                                    <Link to="/reservas" className="underline">
                                        Ver mis reservas
                                    </Link>
                                )}

                                {feedback.type === "cart" && (
                                    <Link to="/carrito" className="underline">
                                        Ver carrito
                                    </Link>
                                )}
                            </p>
                        )}

                        {/* Detalles */}
                        <div className="mt-8 border-t border-sara-line">
                            <Accordion title="Detalles del producto">
                                <ul className="list-disc space-y-1 pl-5">
                                    <li>Material: {producto?.material}</li>
                                    <li>Tallas disponibles: {tallasProducto.join(", ")}</li>
                                    <li>Categoría: {producto?.categoria}</li>
                                    <li>Colección: {producto?.coleccion}</li>
                                </ul>
                            </Accordion>

                            <Accordion title="Retiro y cambios">
                                <p>
                                    Reserva online y retira tu prenda en tienda dentro de las
                                    48 horas. Puedes probártela antes de comprar. Cambios de
                                    talla o color dentro de los 7 días con tu comprobante y
                                    la prenda sin uso.
                                </p>
                            </Accordion>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}