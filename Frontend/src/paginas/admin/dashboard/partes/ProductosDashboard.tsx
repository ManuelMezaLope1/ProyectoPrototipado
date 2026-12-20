
import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Package, Shirt, SportShoe, Palette, Ruler, BookImageIcon, ImageIcon } from 'lucide-react';
import Modal from '../variables/Modal';
import Productos from '../../../usuario/catalogo/partes/Productos';
import type { ImagenInterfaz } from '../../../../servicios/imagenes/interfaz/ImagenInterfaz';
import type { TallaInterfaz } from '../../../../servicios/tallas/interfaz/TallaInterfaz';
import type { CategoriaInterfaz } from '../../../../servicios/categorias/interfaz/CategoriaInterfaz';
import type { ColeccionInterfaz } from '../../../../servicios/colecciones/interfaz/ColeccionInterfaz';
import { obtenerImagenes } from '../../../../servicios/imagenes/ImagenServicio';
import { obtenerColeccion } from '../../../../servicios/colecciones/ColeccionServicio';
import { obtenerCategorias } from '../../../../servicios/categorias/CategoriaServicio';
import { obtenerTallasPorTipo } from '../../../../servicios/tallas/TallaServicio';
import Swal from 'sweetalert2';
import { actualizarProductoApi, eliminarProductoApi, obtenerProductos, registrarProducto } from '../../../../servicios/productos/ProductoServicio';
import type { ProductoCompleto, ProductoInterfaz, ProductoRequest } from '../../../../servicios/productos/interfaz/ProductoInterfaz';
import type { ColorInterfaz } from '../../../../servicios/colores/interfaz/ColorInterfaz';
import { obtenerColores } from '../../../../servicios/colores/ColorServicio';
import { Cargando } from '../../../../componentes/extra/Cargando';

type SeccionPrincipal = "colores" | "tallas" | "colecciones" | "imagenes";

type Seccion = "ropa" | "calzado";

const opcionesPrincipal = [
    {
        id: "color",
        nombre: "Colores",
        icono: Palette,
        descripcion: "Colores disponible.",
    },
    {
        id: "talla",
        nombre: "Tallas",
        icono: Ruler,
        descripcion: "Tallas disponible.",
    },
    {
        id: "coleccion",
        nombre: "Colecciones",
        icono: BookImageIcon,
        descripcion: "Colecciones disponible.",
    },
    {
        id: "imagen",
        nombre: "Imagenes",
        icono: ImageIcon,
        descripcion: "Imágenes disponible.",
    }
] as const;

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

export default function ProductosDashboard() {
    const [seccionPrincipal, setSeccionPrincipal] = useState<SeccionPrincipal>("color");
    const [seccion, setSeccion] = useState<Seccion>("ropa");

    const [productos, setProductos] = useState<ProductoInterfaz[]>([]);

    const [products, setProducts] = useState<ProductoCompleto[]>([]);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [modalAbiertoEdicion, setModalAbiertoEdicion] = useState(false);
    const [modalAbiertoDetalles, setModalAbiertoDetalles] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);

    const [id, setId] = useState<number | null>(null);
    const [nombre, setNombre] = useState("");
    const [precioVenta, setPrecioVenta] = useState<number | "">("");
    const [precioCosto, setPrecioCosto] = useState<number | "">("");
    const [descripcion, setDescripcion] = useState("");
    const [categoriaId, setCategoriaId] = useState<number | "">("");
    const [tallaIds, setTallaIds] = useState<number[]>([]);
    const [imagenIds, setImagenIds] = useState<number[]>([]);
    const [material, setMaterial] = useState("");
    const [coleccionId, setColeccionId] = useState<number | "">("");
    const [colorIds, setColorIds] = useState<number[]>([]);

    const [categorias, setCategorias] = useState<CategoriaInterfaz[]>([]);
    const [colecciones, setColecciones] = useState<ColeccionInterfaz[]>([]);
    const [tallasRopa, setTallasRopa] = useState<TallaInterfaz[]>([]);
    const [tallasCalzado, setTallasCalzado] = useState<TallaInterfaz[]>([]);
    const [imagenes, setImagenes] = useState<ImagenInterfaz[]>([]);
    const [colores, setColores] = useState<ColorInterfaz[]>([]);

    const [guardando, setGuardando] = useState(false);
    const [productoEditando, setProductoEditando] = useState<ProductoCompleto | null>(null);
    const [cargando, setCargando] = useState(false);

    const productsPerPage = 6;
    const totalPages = Math.ceil(products.length / productsPerPage);

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = products.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    useEffect(() => {
        async function cargarDatos() {
            try {
                setCargando(true);
                const [dataImagenes, dataColecciones, dataCategorias, dataColores, dataProductos] = await Promise.all([
                    obtenerImagenes(),
                    obtenerColeccion(),
                    obtenerCategorias(),
                    obtenerColores(),
                    obtenerProductos(),
                ]);

                setImagenes(dataImagenes);
                setColecciones(dataColecciones);
                setCategorias(dataCategorias);
                setColores(dataColores);
                setProducts(dataProductos);

                const datosRopa = await obtenerTallasPorTipo("Ropa");
                setTallasRopa(datosRopa);

                const datosCalzado = await obtenerTallasPorTipo("Calzado");
                setTallasCalzado(datosCalzado);

                await new Promise(resolve => setTimeout(resolve, 150));
                await new Promise(resolve => setTimeout(resolve, 1500));
            } catch (error) {
                console.error("Error al cargar datos:", error);
            } finally {
                setCargando(false);
            }
        }

        cargarDatos();
    }, []);

    const limpiarFormulario = () => {
        setNombre('');
        setPrecioCosto('');
        setPrecioVenta('');
        setDescripcion('');
        setMaterial('');
        setCategoriaId('');
        setImagenIds([])
        setTallaIds([])
        setColorIds([])
        setColeccionId('');
        setId(null);
    };

    const guardarProducto = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!nombre.trim() || !descripcion.trim() || !material.trim() || !precioCosto || !precioVenta || categoriaId === null || coleccionId === null || imagenIds.length === 0 || tallaIds.length === 0 || colorIds.length === 0) {
            Swal.fire({
                icon: "warning",
                title: "Campos incompletos",
                text: "Complete todos los campos."
            });
            return;
        } else if (precioCosto >= precioVenta) {
            Swal.fire({
                icon: "warning",
                title: "Oops...",
                text: "La venta debe ser menor que el costo."
            });
            return;
        }

        const productoExiste = imagenes.some(
            (pro) =>
                pro.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
        );

        if (productoExiste) {
            Swal.fire({
                title: "Producto duplicado",
                text: "Ya existe un producto con ese nombre.",
                icon: "warning",
            });
            return;
        } else {
            setGuardando(true);

            try {
                const datos = {
                    nombre: nombre.trim(),
                    descripcion: descripcion.trim(),
                    material: material.trim(),
                    precio_compra: precioCosto,
                    precio_venta: precioVenta,
                    categoriaId,
                    coleccionId,
                    productoImagenIds: imagenIds,
                    productoTallaIds: tallaIds,
                    productoColorIds: colorIds
                };

                const nuevoProducto = await registrarProducto(datos);

                const data = await obtenerProductos();
                setProducts(data);

                setProductos(prev => [...prev, nuevoProducto]);

                Swal.fire({
                    title: "¡Felicidades!",
                    icon: "success",
                    text: "Se registró un nuevo producto.",
                    timer: 1200,
                    showConfirmButton: false
                });

                limpiarFormulario();
                setModalAbierto(false);

            } catch (error) {
                Swal.fire({
                    title: "Oops...",
                    icon: "error",
                    text: error instanceof Error
                        ? error.message
                        : "No se pudo registrar el producto."
                });
            } finally {
                setGuardando(false);
            }
        }
    }

    const actualizarProducto = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!productoEditando) return;

        const datos: ProductoRequest = {
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
            material: material.trim(),
            precio_compra: Number(precioCosto),
            precio_venta: Number(precioVenta),
            categoriaId: Number(categoriaId),
            coleccionId: Number(coleccionId),
            productoImagenIds: imagenIds,
            productoTallaIds: tallaIds,
            productoColorIds: colorIds
        };

        try {
            await actualizarProductoApi(productoEditando.id!, datos);

            const productosActualizados = await obtenerProductos();
            setProducts(productosActualizados);

            setModalAbierto(false);
            setProductoEditando(null);

            Swal.fire({
                icon: "success",
                title: "Producto actualizado",
                text: "Los cambios se guardaron correctamente.",
                timer: 1200,
                showConfirmButton: false
            });

            limpiarFormulario();
            setModalAbiertoEdicion(false);
        } catch (error) {
            console.error("Error al actualizar producto:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo actualizar el producto."
            });
        }
    }

    const editarProducto = (producto: ProductoCompleto) => {
        setProductoEditando(producto);

        setNombre(producto.nombre);
        setDescripcion(producto.descripcion);
        setMaterial(producto.material);
        setPrecioCosto(producto.precioCompra);
        setPrecioVenta(producto.precioVenta);

        setCategoriaId(producto.categoriaId ?? null);
        setColeccionId(producto.coleccionId ?? null);

        setTallaIds(
            producto.tallasIds
                ? producto.tallasIds.split(",").map((id) => Number(id.trim()))
                : []
        );

        setImagenIds(
            producto.imagenesIds
                ? producto.imagenesIds.split(",").map((id) => Number(id.trim()))
                : []
        );

        setColorIds(
            producto.coloresIds
                ? producto.coloresIds.split(",").map((id) => Number(id.trim()))
                : []
        );

        setModalAbiertoEdicion(true);
    };

    const verDetalles = (producto: ProductoCompleto) => {
        setNombre(producto.nombre);
        setDescripcion(producto.descripcion);
        setMaterial(producto.material);
        setPrecioCosto(producto.precioCompra);
        setPrecioVenta(producto.precioVenta);

        setCategoriaId(producto.categoriaId ?? null);
        setColeccionId(producto.coleccionId ?? null);

        setTallaIds(
            producto.tallasIds
                ? producto.tallasIds.split(",").map((id) => Number(id.trim()))
                : []
        );

        setImagenIds(
            producto.imagenesIds
                ? producto.imagenesIds.split(",").map((id) => Number(id.trim()))
                : []
        );

        setColorIds(
            producto.coloresIds
                ? producto.coloresIds.split(",").map((id) => Number(id.trim()))
                : []
        );

        setModalAbiertoDetalles(true);
    }

    const eliminarProducto = async (id: number) => {
        const result = await Swal.fire({
            title: "¿Está seguro?",
            icon: "warning",
            text: "¿Deseas eliminar este producto?",
            showCancelButton: true,
            confirmButtonText: "Estoy seguro",
            cancelButtonText: "Cancelar"
        });

        if (!result.isConfirmed) return;

        try {
            await eliminarProductoApi(id);

            const dataProductos = await obtenerProductos();
            setProducts(dataProductos);

            Swal.fire({
                title: "¡Felicidades!",
                icon: "success",
                text: "Se eliminó el producto.",
                timer: 1000,
                showConfirmButton: false
            });

        } catch (error) {
            console.error(error);

            Swal.fire({
                title: "Error",
                icon: "error",
                text: error instanceof Error
                    ? error.message
                    : "No se pudo eliminar el producto."
            });
        }
    };

    return (
        <>
            {cargando ? (
                <div className="flex items-center justify-center mt-5">
                    <Cargando mensaje="Cargando productos..." />
                </div>
            ) : (
                <>
                    <div>
                        <div className="mb-5 flex items-center justify-between">
                            <h1 className="mt-3 text-3xl">Productos</h1 >

                            <button onClick={() => setModalAbierto(true)} className="btn-agregar">
                                <Plus size={18} />
                                Agregar producto
                            </button>
                        </div >

                        <div className="rounded-xl border border-slate-200 bg-white p-6">
                            <div className="flex flex-col items-center justify-center gap-2 py-8 text-slate-400">
                                {products.length === 0
                                    ?
                                    <>
                                        <Package size={42} strokeWidth={1.5} />
                                        <p className="text-sm font-medium">
                                            Gestión de productos
                                        </p>
                                    </>
                                    :
                                    <div className="text-sm font-medium">
                                        <Productos items={currentProducts} isAdmin={true} eliminarProducto={eliminarProducto} editarProducto={editarProducto} verDetalles={verDetalles} />

                                        <div className="mt-10 flex items-center justify-center gap-2">
                                            <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1} className="px-4 py-2 border border-sara-line text-sm hover:bg-sara-ink hover:text-white disabled:opacity-30 disabled:cursor-not-allowed">
                                                Anterior
                                            </button>

                                            {Array.from({ length: totalPages }, (_, index) => (
                                                <button key={index} onClick={() => setCurrentPage(index + 1)}
                                                    className={`h-9 w-9 border text-sm transition-colors ${currentPage === index + 1
                                                        ? "bg-sara-ink text-white border-sara-ink"
                                                        : "border-sara-line text-sara-ink hover:bg-sara-sand"
                                                        }`}>
                                                    {index + 1}
                                                </button>
                                            ))}

                                            <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage === totalPages || totalPages === 0} className="px-4 py-2 border border-sara-line text-sm hover:bg-sara-ink hover:text-white disabled:opacity-30 disabled:cursor-not-allowed">
                                                Siguiente
                                            </button>

                                        </div>

                                        <p className="mt-4 text-center text-xs text-gray-500">
                                            Mostrando {currentProducts.length > 0 ? indexOfFirstProduct + 1 : 0}
                                            {" - "}
                                            {indexOfFirstProduct + currentProducts.length}
                                            {" de "}
                                            {products.length} productos
                                        </p>
                                    </div>
                                }
                            </div>
                        </div>


                        <Modal maxWidth="max-w-xxl" abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Registrar producto">
                            <form onSubmit={guardarProducto} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="row-span-3">
                                        <div className="grid gap-4 sm:grid-cols-3">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-heading">
                                                    Nombre
                                                </label>
                                                <input type="text" className="input w-full" placeholder="Ej. Blazer estructurado" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-heading">
                                                    Precio Costo
                                                </label>
                                                <input type="number" min="0.01" step="0.01" className="input w-full" placeholder="Ej. 129.90" value={precioCosto}
                                                    onChange={(e) =>
                                                        setPrecioCosto(e.target.value === "" ? "" : Number(e.target.value))
                                                    }
                                                    required />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-heading">
                                                    Precio Venta
                                                </label>
                                                <input type="number" min="0.01" step="0.01" className="input w-full" placeholder="Ej. 129.90" value={precioVenta}
                                                    onChange={(e) =>
                                                        setPrecioVenta(e.target.value === "" ? "" : Number(e.target.value))
                                                    }
                                                    required />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-2 mt-2 block text-sm font-medium text-heading">
                                                Descripción
                                            </label>
                                            <textarea className="input min-h-24 w-full resize-y" placeholder="Describe el producto..." value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required />
                                        </div>

                                        <div>
                                            <label className="mb-2 mt-2 block text-sm font-medium text-heading">
                                                Categoría
                                            </label>
                                            <select className="select w-full" value={categoriaId}
                                                onChange={(e) =>
                                                    setCategoriaId(e.target.value === "" ? "" : Number(e.target.value))
                                                }
                                                required>
                                                <option value="">Selecciona una categoría</option>
                                                {categorias.map((cat) => (
                                                    <option key={cat.id} value={cat.id}>
                                                        {cat.nombre}
                                                    </option>
                                                ))}
                                            </select>

                                            <div>
                                                <label className="mb-2 mt-2 block text-sm font-medium text-heading">
                                                    Material
                                                </label>
                                                <input type="text" className="input w-full" placeholder="Ej. Mezcla de poliéster y viscosa" value={material} onChange={(e) => setMaterial(e.target.value)} />
                                            </div>
                                        </div>
                                    </div>


                                    <div className="space-y-5">
                                        <div className="flex flex-wrap gap-3 border-b border-sara-line pb-4">
                                            {opcionesPrincipal.map((opcion) => {
                                                const Icon = opcion.icono;
                                                const activo = seccionPrincipal === opcion.id;

                                                return (
                                                    <button key={opcion.id} onClick={() => setSeccionPrincipal(opcion.id)} type="button"
                                                        className={`flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activo
                                                            ? "bg-sara-ink text-white"
                                                            : "border border-sara-line text-sara-stone hover:bg-sara-sand"
                                                            }`}>
                                                        <Icon size={17} /> {opcion.nombre}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {seccionPrincipal === 'color' && (
                                            <>
                                                <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                                                    {colores.map((cid) => {
                                                        return (
                                                            <>
                                                                <div className="flex flex-col items-center m-1">
                                                                    <button key={cid.id} type="button"
                                                                        onClick={() =>
                                                                            setColorIds((prev) =>
                                                                                prev.includes(cid.id)
                                                                                    ? prev.filter((id) => id !== cid.id)
                                                                                    : [...prev, cid.id]
                                                                            )
                                                                        }
                                                                        className={`flex h-[46px] w-[46px] items-center justify-center rounded-full border ${colorIds.includes(cid.id) ? 'border-sara-ink' : 'border-transparent'
                                                                            }`}>
                                                                        <span className="h-[34px] w-[34px] rounded-full border border-sara-line" style={{ backgroundColor: cid?.hex }} />
                                                                    </button>
                                                                    <span>{cid?.nombre}</span>
                                                                </div>
                                                            </>
                                                        );
                                                    })}
                                                </div>
                                            </>
                                        )}

                                        {seccionPrincipal === 'talla' && (
                                            <>
                                                <div>
                                                    <div>
                                                        <div className="flex flex-wrap gap-3 border-b border-sara-line pb-4">
                                                            {opciones.map((opcion) => {
                                                                const Icon = opcion.icono;
                                                                const activo = seccion === opcion.id;

                                                                return (
                                                                    <button key={opcion.id} onClick={() => setSeccion(opcion.id)} type="button"
                                                                        className={`flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activo
                                                                            ? "bg-sara-ink text-white"
                                                                            : "border border-sara-line text-sara-stone hover:bg-sara-sand"
                                                                            }`}>
                                                                        <Icon size={17} />
                                                                        {opcion.nombre}
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>

                                                    <br />
                                                    {seccion === "ropa" ? (
                                                        <div className="flex flex-wrap items-center justify-center gap-2">
                                                            {tallasRopa.map((talla) => (
                                                                <button key={talla.id} type="button" type="button"
                                                                    onClick={() =>
                                                                        setTallaIds((prev) =>
                                                                            prev.includes(talla.id)
                                                                                ? prev.filter((id) => id !== talla.id)
                                                                                : [...prev, talla.id]
                                                                        )
                                                                    }
                                                                    className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${tallaIds.includes(talla.id)
                                                                        ? "border-sara-ink bg-sara-ink text-white"
                                                                        : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                                                                        }`}>
                                                                    {talla.talla}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-wrap items-center justify-center gap-2">
                                                            {tallasCalzado.map((talla) => (
                                                                <button key={talla.id} type="button"
                                                                    onClick={() =>
                                                                        setTallaIds((prev) =>
                                                                            prev.includes(talla.id)
                                                                                ? prev.filter((id) => id !== talla.id)
                                                                                : [...prev, talla.id]
                                                                        )
                                                                    }
                                                                    className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${tallaIds.includes(talla.id)
                                                                        ? "border-sara-ink bg-sara-ink text-white"
                                                                        : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                                                                        }`}>
                                                                    {talla.talla}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </>
                                        )}

                                        {seccionPrincipal === 'coleccion' && (
                                            <>
                                                <div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {colecciones.map((col) => (
                                                            <button key={col.id} type="button" onClick={() => setColeccionId(col.id)} type="button"
                                                                className={`border px-4 py-2 text-sm transition ${coleccionId === col.id
                                                                    ? "border-sara-ink bg-sara-ink text-white"
                                                                    : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                                                                    }`}>
                                                                {col.titulo}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        {seccionPrincipal === 'imagen' && (
                                            <>
                                                <div>
                                                    <label className="mb-3 block text-sm font-medium text-heading">
                                                        Imágenes
                                                    </label>

                                                    <div className="h-[210px] overflow-y-auto">
                                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                                            {imagenes.map((img) => (
                                                                <button key={img.id} type="button"
                                                                    onClick={() =>
                                                                        setImagenIds((prev) =>
                                                                            prev.includes(img.id)
                                                                                ? prev.filter((id) => id !== img.id)
                                                                                : [...prev, img.id]
                                                                        )
                                                                    }
                                                                    className={`relative overflow-hidden border-2 text-left transition ${imagenIds.includes(img.id)
                                                                        ? "border-sara-ink"
                                                                        : "border-sara-line hover:border-sara-stone"
                                                                        }`}>
                                                                    <img src={
                                                                        img.url.startsWith("http")
                                                                            ? img.url
                                                                            : `${import.meta.env.VITE_API_URL}${img.url}`
                                                                    }
                                                                        alt={img.nombre} className="h-24 w-full object-cover" />

                                                                    <div className="flex items-center gap-2 p-2">
                                                                        <span className={`flex h-4 w-4 items-center justify-center border ${imagenIds.includes(img.id)
                                                                            ? "border-sara-ink bg-sara-ink text-white"
                                                                            : "border-sara-line"
                                                                            }`}>

                                                                            {imagenIds.includes(img.id) && (
                                                                                <span className="text-xs">✓</span>
                                                                            )}
                                                                        </span>

                                                                        <span className="truncate text-xs text-sara-ink">
                                                                            {img.nombre}
                                                                        </span>
                                                                    </div>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 border-t border-sara-line pt-5">
                                    <button type="button" onClick={() => setModalAbierto(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                                        Cancelar
                                    </button>

                                    <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                                        Guardar producto
                                    </button>
                                </div>
                            </form>
                        </Modal>


                        <Modal maxWidth="max-w-xxl" abierto={modalAbiertoEdicion} onCerrar={() => { setModalAbiertoEdicion(false); setProductoEditando(null); limpiarFormulario() }} titulo="Actualizar producto">
                            <form onSubmit={actualizarProducto} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="row-span-3">
                                        <div className="grid gap-4 sm:grid-cols-3">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium">
                                                    Nombre
                                                </label>
                                                <input type="text" className="input w-full" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium">
                                                    Precio Costo
                                                </label>
                                                <input type="number" min="0.01" step="0.01" className="input w-full" value={precioCosto}
                                                    onChange={(e) =>
                                                        setPrecioCosto(e.target.value === "" ? "" : Number(e.target.value))
                                                    }
                                                    required />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium">
                                                    Precio Venta
                                                </label>
                                                <input type="number" min="0.01" step="0.01" className="input w-full" value={precioVenta}
                                                    onChange={(e) =>
                                                        setPrecioVenta(e.target.value === "" ? "" : Number(e.target.value))
                                                    }
                                                    required />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-2 mt-2 block text-sm font-medium">
                                                Descripción
                                            </label>
                                            <textarea className="input min-h-24 w-full resize-y" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required />
                                        </div>

                                        <div>
                                            <label className="mb-2 mt-2 block text-sm font-medium">
                                                Categoría
                                            </label>
                                            <select className="select w-full" value={categoriaId}
                                                onChange={(e) =>
                                                    setCategoriaId(e.target.value === "" ? "" : Number(e.target.value))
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
                                            <label className="mb-2 mt-2 block text-sm font-medium">
                                                Material
                                            </label>
                                            <input type="text" className="input w-full" value={material} onChange={(e) => setMaterial(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="space-y-5">
                                        <div className="flex flex-wrap gap-3 border-b border-sara-line pb-4">
                                            {opcionesPrincipal.map((opcion) => {
                                                const Icon = opcion.icono;
                                                const activo = seccionPrincipal === opcion.id;

                                                return (
                                                    <button key={opcion.id} onClick={() => setSeccionPrincipal(opcion.id)} type="button"
                                                        className={`flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activo
                                                            ? "bg-sara-ink text-white"
                                                            : "border border-sara-line text-sara-stone hover:bg-sara-sand"
                                                            }`}>
                                                        <Icon size={17} /> {opcion.nombre}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {seccionPrincipal === 'color' && (
                                            <>
                                                <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                                                    {colores.map((cid) => {
                                                        return (
                                                            <>
                                                                <div className="flex flex-col items-center m-1">
                                                                    <button key={cid.id} type="button"
                                                                        onClick={() =>
                                                                            setColorIds((prev) =>
                                                                                prev.includes(cid.id)
                                                                                    ? prev.filter((id) => id !== cid.id)
                                                                                    : [...prev, cid.id]
                                                                            )
                                                                        }
                                                                        className={`flex h-[46px] w-[46px] items-center justify-center rounded-full border ${colorIds.includes(cid.id) ? 'border-sara-ink' : 'border-transparent'
                                                                            }`}>
                                                                        <span className="h-[34px] w-[34px] rounded-full border border-sara-line" style={{ backgroundColor: cid?.hex }} />
                                                                    </button>
                                                                    <span>{cid?.nombre}</span>
                                                                </div>
                                                            </>
                                                        );
                                                    })}
                                                </div>
                                            </>
                                        )}

                                        {seccionPrincipal === 'talla' && (
                                            <>
                                                <div>
                                                    <div>
                                                        <div className="flex flex-wrap gap-3 border-b border-sara-line pb-4">
                                                            {opciones.map((opcion) => {
                                                                const Icon = opcion.icono;
                                                                const activo = seccion === opcion.id;

                                                                return (
                                                                    <button key={opcion.id} onClick={() => setSeccion(opcion.id)} type="button"
                                                                        className={`flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activo
                                                                            ? "bg-sara-ink text-white"
                                                                            : "border border-sara-line text-sara-stone hover:bg-sara-sand"
                                                                            }`}>
                                                                        <Icon size={17} />
                                                                        {opcion.nombre}
                                                                    </button>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>

                                                    <br />
                                                    {seccion === "ropa" ? (
                                                        <div className="flex flex-wrap gap-2">
                                                            {tallasRopa.map((talla) => (
                                                                <button key={talla.id} type="button"
                                                                    onClick={() =>
                                                                        setTallaIds((prev) =>
                                                                            prev.includes(talla.id)
                                                                                ? prev.filter((id) => id !== talla.id)
                                                                                : [...prev, talla.id]
                                                                        )
                                                                    }
                                                                    className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${tallaIds.includes(talla.id)
                                                                        ? "border-sara-ink bg-sara-ink text-white"
                                                                        : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                                                                        }`}>
                                                                    {talla.talla}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-wrap gap-2">
                                                            {tallasCalzado.map((talla) => (
                                                                <button key={talla.id} type="button"
                                                                    onClick={() =>
                                                                        setTallaIds((prev) =>
                                                                            prev.includes(talla.id)
                                                                                ? prev.filter((id) => id !== talla.id)
                                                                                : [...prev, talla.id]
                                                                        )
                                                                    }
                                                                    className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${tallaIds.includes(talla.id)
                                                                        ? "border-sara-ink bg-sara-ink text-white"
                                                                        : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                                                                        }`}>
                                                                    {talla.talla}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </>
                                        )}

                                        {seccionPrincipal === 'coleccion' && (
                                            <>
                                                <div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {colecciones.map((col) => (
                                                            <button key={col.id} type="button" onClick={() => setColeccionId(col.id)}
                                                                className={`border px-4 py-2 text-sm transition ${coleccionId === col.id
                                                                    ? "border-sara-ink bg-sara-ink text-white"
                                                                    : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                                                                    }`}>
                                                                {col.titulo}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        {seccionPrincipal === 'imagen' && (
                                            <>
                                                <div>
                                                    <label className="mb-3 block text-sm font-medium">
                                                        Imágenes
                                                    </label>

                                                    <div className="h-[190px] overflow-y-auto">
                                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                                            {imagenes.map((img) => (
                                                                <button key={img.id} type="button"
                                                                    onClick={() =>
                                                                        setImagenIds((prev) =>
                                                                            prev.includes(img.id)
                                                                                ? prev.filter((id) => id !== img.id)
                                                                                : [...prev, img.id]
                                                                        )
                                                                    }
                                                                    className={`relative overflow-hidden border-2 text-left transition ${imagenIds.includes(img.id)
                                                                        ? "border-sara-ink"
                                                                        : "border-sara-line hover:border-sara-stone"
                                                                        }`}>
                                                                    <img src={
                                                                        img.url.startsWith("http")
                                                                            ? img.url
                                                                            : `${import.meta.env.VITE_API_URL}${img.url}`
                                                                    } alt={img.nombre} className="h-24 w-full object-cover" />

                                                                    <div className="flex items-center gap-2 p-2">
                                                                        <span className={`flex h-4 w-4 items-center justify-center border ${imagenIds.includes(img.id)
                                                                            ? "border-sara-ink bg-sara-ink text-white"
                                                                            : "border-sara-line"
                                                                            }`}>
                                                                            {imagenIds.includes(img.id) && (
                                                                                <span className="text-xs">✓</span>
                                                                            )}
                                                                        </span>

                                                                        <span className="truncate text-xs text-sara-ink">
                                                                            {img.nombre}
                                                                        </span>
                                                                    </div>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 border-t border-sara-line pt-5">
                                    <button type="button"
                                        onClick={() => { setModalAbiertoEdicion(false); setProductoEditando(null); limpiarFormulario() }} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                                        Cancelar
                                    </button>

                                    <button type="submit" className="rounded-lg bg-sara-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-sara-brown">
                                        Actualizar producto
                                    </button>
                                </div>
                            </form>
                        </Modal>

                        <Modal maxWidth="max-w-5xl" abierto={modalAbiertoDetalles} onCerrar={() => setModalAbiertoDetalles(false)} titulo="Detalles del producto" >
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
                                <div className="space-y-7">
                                    <section>
                                        <p className="text-xs uppercase tracking-[0.2em] text-sara-stone">
                                            Información general
                                        </p>

                                        <h2 className="mt-2 text-2xl font-semibold text-sara-ink">
                                            {nombre || "Sin nombre"}
                                        </h2>
                                    </section>
                                    <div className="border-t border-sara-line" />
                                    <section className="grid grid-cols-2 gap-3">
                                        <div className="border border-sara-line bg-sara-cream/40 p-4">
                                            <p className="text-xs uppercase tracking-wider text-sara-stone">
                                                Precio de costo
                                            </p>
                                            <p className="mt-2 text-xl font-semibold text-sara-ink">
                                                S/ {Number(precioCosto).toFixed(2)}
                                            </p>
                                        </div>

                                        <div className="border border-sara-line bg-sara-cream/40 p-4">
                                            <p className="text-xs uppercase tracking-wider text-sara-stone">
                                                Precio de venta
                                            </p>
                                            <p className="mt-2 text-xl font-semibold text-sara-ink">
                                                S/ {Number(precioVenta).toFixed(2)}
                                            </p>
                                        </div>
                                    </section>
                                    <div className="border-t border-sara-line" />
                                    <section className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sara-stone">
                                                Descripción
                                            </p>
                                            <p className="border-l-2 border-sara-line py-1 pl-4 text-sm leading-7 text-sara-ink">
                                                {descripcion || "Sin descripción disponible"}
                                            </p>
                                        </div>

                                        <div>
                                            <div>
                                                <p className="mb-2 text-xs uppercase tracking-wider text-sara-stone">
                                                    Material
                                                </p>
                                                <p className="border-l-2 border-sara-line py-1 pl-4 text-sm leading-7 text-sara-ink">
                                                    {material || "No especificado"}
                                                </p>
                                            </div>
                                        </div>
                                    </section>
                                    <div className="border-t border-sara-line" />
                                    <section className="grid grid-cols-4 gap-4">
                                        <div className="col-span-2">
                                            <p className="text-xs uppercase tracking-wider text-sara-stone">
                                                Categoría
                                            </p>
                                            <p className="mt-2 text-sm font-medium text-sara-ink">
                                                {categorias.find(cat =>
                                                    Number(cat.id) === Number(categoriaId)
                                                )?.nombre || "Sin categoría"}
                                            </p>
                                        </div>

                                        <div className="col-span-2">
                                            <p className="text-xs uppercase tracking-wider text-sara-stone">
                                                Colección
                                            </p>
                                            <p className="mt-2 text-sm font-medium text-sara-ink">
                                                {colecciones.find(col =>
                                                    Number(col.id) === Number(coleccionId)
                                                )?.titulo || "Sin colección"}
                                            </p>
                                        </div>
                                    </section>
                                    <div className="border-t border-sara-line" />
                                    <section>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <h3 className="text-xs uppercase tracking-[0.2em] text-sara-stone">
                                                    Tallas disponibles
                                                </h3>

                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {tallaIds.length > 0 ? (
                                                        tallaIds.map(id => {
                                                            const talla = [...tallasRopa, ...tallasCalzado]
                                                                .find(t => Number(t.id) === Number(id));

                                                            return talla ? (
                                                                <span key={id} className="flex h-10 min-w-10 items-center justify-center border border-sara-line bg-sara-cream/40 px-3 text-sm text-sara-ink">
                                                                    {talla.talla}
                                                                </span>
                                                            ) : null;
                                                        })
                                                    ) : (
                                                        <p className="text-sm text-sara-stone">
                                                            No hay tallas registradas.
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="text-xs uppercase tracking-[0.2em] text-sara-stone">
                                                    Colores disponibles
                                                </h3>

                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {colorIds.length > 0 ? (
                                                        colorIds.map(id => {
                                                            const color = [...colores]
                                                                .find(t => Number(t.id) === Number(id));

                                                            return color ? (
                                                                <>
                                                                    <div className="flex flex-col items-center m-1">
                                                                        <div key={id} className={`flex h-[46px] w-[46px] items-center justify-center rounded-full}`}>
                                                                            <span className="h-[34px] w-[34px] rounded-full border border-sara-line" style={{ backgroundColor: color?.hex }} />
                                                                        </div>
                                                                        <span>{color?.nombre}</span>
                                                                    </div>
                                                                </>
                                                            ) : null;
                                                        })
                                                    ) : (
                                                        <p className="text-sm text-sara-stone">
                                                            No hay tallas registradas.
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                    </section>
                                </div>

                                <div className="border-t border-sara-line pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                                    <section>
                                        <h3 className="text-xs uppercase tracking-[0.2em] text-sara-stone">
                                            Imágenes del producto
                                        </h3>

                                        <p className="mt-1 text-xs text-sara-stone">
                                            {imagenIds.length} imágenes registradas
                                        </p>

                                        <div className="mt-5 grid grid-cols-2 gap-3">
                                            {imagenIds.length > 0 ? (
                                                imagenIds.map(id => {
                                                    const img = imagenes.find(i =>
                                                        Number(i.id) === Number(id)
                                                    );

                                                    return img ? (
                                                        <div key={id} className="group">
                                                            <div className="aspect-[1] overflow-hidden bg-sara-cream">
                                                                <img src={
                                                                    img.url.startsWith("http")
                                                                        ? img.url
                                                                        : `${import.meta.env.VITE_API_URL}${img.url}`
                                                                }
                                                                    alt={img.nombre} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                                />
                                                            </div>
                                                        </div>
                                                    ) : null;
                                                })
                                            ) : (
                                                <p className="col-span-2 py-10 text-center text-sm text-sara-stone">
                                                    No hay imágenes registradas.
                                                </p>
                                            )}
                                        </div>
                                    </section>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-end border-t border-sara-line pt-5">
                                <button type="button" onClick={() => setModalAbiertoDetalles(false)} className="bg-sara-ink px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-sara-brown">
                                    Cerrar
                                </button>
                            </div>
                        </Modal>
                    </div >
                </>
            )
            }
        </>
    );
}