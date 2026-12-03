import { Info, Package, Plus } from "lucide-react"
import { obtenerCategorias } from "../../../../servicios/categorias/CategoriaServicio";
import { useEffect, useState } from "react";
import type { CategoriaInterfaz } from "../../../../servicios/categorias/interfaz/CategoriaInterfaz";
import { obtenerDetallesProductos, obtenerProductosPorCategoria, registrarHistorialEntrada } from "../../../../servicios/historiales/HistorialServicio";
import type { HistorialRequest, ProductoCategoriaInterfaz } from "../../../../servicios/historiales/interfaz/HistorialInterfaz";
import Swal from "sweetalert2";
import { actualizarCantidadProducto } from "../../../../servicios/productos/ProductoServicio";

export default function EntradasDashboard() {
    const [categoriaId, setCategoriaId] = useState<number | "">("");
    const [categorias, setCategorias] = useState<CategoriaInterfaz[]>([]);
    const [productoId, setProductoId] = useState<number | "">("");
    const [productos, setProductos] = useState<ProductoCategoriaInterfaz[]>([]);
    const [productosAgregados, setProductosAgregados] = useState<any[]>([]);
    const fechaActual = new Date().toISOString().split("T")[0];

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [dataCategorias] = await Promise.all([
                    obtenerCategorias()
                ]);

                setCategorias(dataCategorias);
            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        }

        cargarDatos();
    }, []);

    const cambiarCategoria = async (categoriaId: number) => {
        setCategoriaId(categoriaId);
        setProductoId("");
        setProductos([]);

        try {
            const productosCategoria =
                await obtenerProductosPorCategoria(categoriaId);

            setProductos(productosCategoria);

        } catch (error) {
            console.error("No se pudieron cargar los productos:", error);
        }
    };

    const agregarProducto = async () => {
        if (!productoId) {
            Swal.fire({
                icon: "warning",
                title: "Selecciona un producto",
                text: "Debes seleccionar un producto antes de agregarlo."
            });
            return;
        }

        const productoSeleccionado = productos.find(
            p => Number(p.productoId) === Number(productoId)
        );

        if (!productoSeleccionado) return;

        // Evitar productos duplicados
        const yaExiste = productosAgregados.some(
            p => Number(p.productoId) === Number(productoId)
        );

        if (yaExiste) {
            Swal.fire({
                icon: "info",
                title: "Producto agregado",
                text: "Este producto ya se encuentra en la lista."
            });
            return;
        }

        try {
            const detallesProductos = await obtenerDetallesProductos(productoId);

            const primeraImagen = detallesProductos[0].imagenes?.split(", ")[0];

            setProductosAgregados(prev => [
                ...prev,
                {
                    ...detallesProductos[0],
                    cantidad: 1,
                    imagen: primeraImagen
                }
            ]);

            console.log(productosAgregados)

            setProductoId("");

        } catch (error) {
            console.error(
                "No se pudieron cargar los detalles del producto:",
                error
            );
        }
    };

    const guardarHistorial = async () => {
        try {
            const detalles = productosAgregados.map(producto => ({
                productoId: producto.productoId,
                cantidad: Number(producto.cantidad),
                total: Number(producto.precioCompra) * Number(producto.cantidad)
            }));

            const total = detalles.reduce(
                (acumulado, producto) => acumulado + producto.total,
                0
            );

            const historial: HistorialRequest = {
                fecha: fechaActual,
                tipo: "Entrada",
                cantidad_productos: detalles.reduce(
                    (acumulado, producto) => acumulado + producto.cantidad,
                    0
                ),
                total: total
            };

            const resultado = await registrarHistorialEntrada(
                historial,
                detalles
            );

            await Promise.all(
                productosAgregados.map(producto =>
                    actualizarCantidadProducto(
                        producto.productoId,
                        {
                            cantidad: producto.cantidadActual+Number(producto.cantidad)
                        }
                    )
                )
            );

            console.log("Historial registrado:", resultado);

            Swal.fire({
                icon: "success",
                title: "Entrada registrada",
                text: "El historial y sus productos se registraron correctamente.",
                timer: 1200,
                showConfirmButton: false
            });

            setProductosAgregados([]);

        } catch (error) {
            console.error("Error al registrar entrada:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo completar el registro de la entrada."
            });
        }
    }

    return (
        <>
            <div className="space-y-8">
                <div className="border-b border-sara-line pb-5">
                    <h1 className="mt-3 text-3xl">Entradas</h1>
                    <p className="mt-2 text-sm text-sara-stone">
                        Registra el ingreso de productos al inventario de la tienda.
                    </p>
                </div>

                <div className="border border-sara-line bg-white p-6 md:p-8">
                    <div className="mb-6">
                        <h2 className="text-xl">Nueva entrada</h2>
                        <p className="mt-1 text-sm text-sara-stone">
                            Selecciona una categoría y el producto que deseas ingresar.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div>
                            <label htmlFor="categoria" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                                Categoría
                            </label>

                            <select className="select w-full" value={categoriaId}
                                onChange={(e) =>
                                    cambiarCategoria(e.target.value === "" ? null : Number(e.target.value))
                                }
                                required>
                                <option value="">Selecciona una categoría</option>
                                {categorias.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="producto" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone" >
                                Producto
                            </label>

                            <select className="select w-full" name="producto" id="producto" value={productoId}
                                onChange={(e) =>
                                    setProductoId(
                                        e.target.value === "" ? "" : Number(e.target.value)
                                    )
                                }
                                disabled={categoriaId === ""} required>
                                <option value="">
                                    {categoriaId === ""
                                        ? "--Seleccione primero una categoría--"
                                        : "--Selecciona un producto--"}
                                </option>

                                {productos.map((p) => (
                                    <option key={p.productoId} value={p.productoId}>
                                        {p.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-end">
                            <button onClick={agregarProducto} className="btn-agregar w-full justify-center">
                                <Plus size={18} /> Agregar producto
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border border-sara-line bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sara-line px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center bg-sara-sand">
                                <Package size={20} className="text-sara-brown" />
                            </div>

                            <div>
                                <h2 className="text-lg">Productos agregados</h2>
                                <p className="text-xs text-sara-stone">
                                    Productos incluidos en esta entrada.
                                </p>
                            </div>
                        </div>

                        <span className="border border-sara-line px-3 py-1 text-xs text-sara-stone">
                            {productosAgregados.length} productos
                        </span>
                    </div>

                    {productosAgregados.length === 0 ? (
                        <div className="flex min-h-[280px] flex-col items-center justify-center px-6 py-12 text-center">
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sara-cream">
                                <Info size={25} className="text-sara-brown" />
                            </div>

                            <h3 className="text-xl">Sin productos</h3>

                            <p className="mt-2 max-w-sm text-sm leading-relaxed text-sara-stone">
                                Agrega productos para registrar una nueva entrada.
                                Aquí aparecerán los productos seleccionados.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-2">
                                {productosAgregados.map((producto, index) => (
                                    <div key={producto.productoId} className="flex gap-4 border border-sara-line p-4 transition hover:border-sara-brown/50">
                                        <div className="h-28 w-24 shrink-0 overflow-hidden bg-sara-cream">
                                            {producto.imagen ? (
                                                <img src={producto.imagen?.startsWith("http") ? producto.imagen : `${import.meta.env.VITE_API_URL}${producto.imagen}`} alt={producto.nombre} className="" />
                                            ) : (
                                                <div className="flex h-full items-center justify-center">
                                                    <Package size={28} className="text-sara-stone" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                                            <div>
                                                <p className="text-xs uppercase tracking-wider text-sara-stone">
                                                    Producto {index + 1}
                                                </p>

                                                <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-sara-ink">
                                                    {producto.nombre}
                                                </h3>
                                            </div>

                                            <div className="mt-3 grid grid-cols-2 gap-3">
                                                <div>
                                                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-sara-stone">
                                                        Cantidad
                                                    </label>

                                                    <input type="number" min="1" value={producto.cantidad}
                                                        onChange={(e) => {
                                                            const cantidad = Math.max(
                                                                1,
                                                                Number(e.target.value) || 1
                                                            );

                                                            setProductosAgregados(prev =>
                                                                prev.map(p =>
                                                                    p.productoId === producto.productoId
                                                                        ? { ...p, cantidad }
                                                                        : p
                                                                )
                                                            );
                                                        }}
                                                        className="w-full border border-sara-line bg-white px-2 py-2 text-sm text-sara-ink outline-none focus:border-sara-brown" />
                                                </div>

                                                <div>
                                                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-sara-stone">
                                                        Precio de Compra
                                                    </p>

                                                    <p className="py-2 text-sm font-medium text-sara-ink">
                                                        S/ {Number(producto.precioCompra).toFixed(2)}
                                                    </p>
                                                </div>

                                            </div>

                                            <div className="mt-3 flex items-center justify-between border-t border-sara-line pt-3">
                                                <span className="text-xs text-sara-stone">
                                                    Total
                                                </span>

                                                <span className="text-base font-semibold text-sara-ink">
                                                    S/ {(producto.cantidad * producto.precioCompra).toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end eyebrow border-sara-line m-4">
                                <button onClick={guardarHistorial} className="btn-agregar mt-2">Guardar Entrada</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    )
}