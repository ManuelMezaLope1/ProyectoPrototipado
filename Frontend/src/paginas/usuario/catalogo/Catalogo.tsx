import { useEffect, useState } from "react";
import Productos from "./partes/Productos";
import { Package } from "lucide-react";
import Filtro from "./partes/Filtro";
import HeaderCatalogo from "./partes/HeaderCatalogo";
import { obtenerProductoCompletoPorFiltros, obtenerProductos } from "../../../servicios/productos/ProductoServicio";
import type { ProductoCompleto } from "../../../servicios/productos/interfaz/ProductoInterfaz";
import { filterProducts } from "./variable/FilterProductsVariable";
import { SkeletonCatalogo } from "../../../componentes/extra/Cargando";

export default function Catalogo() {
    const [products, setProducts] = useState<ProductoCompleto[]>([]);
    const [productos, setProductos] = useState<ProductoCompleto[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [precioMinimo, setPrecioMinimo] = useState<number | null>(0);
    const [precioMaximo, setPrecioMaximo] = useState<number>(0);
    const [opcion, setOpcion] = useState<any>(null);

    const [loading, setLoading] = useState(true);
    const [loadingFiltros, setLoadingFiltros] = useState(false);

    useEffect(() => {
        async function datos() {
            try {
                setLoading(true);

                const [datosProductos] = await Promise.all([
                    obtenerProductos()
                ]);

                setProductos(datosProductos);

                const precioAlto = datosProductos.map(pm => pm.precioMaximo).sort((a, b) => b - a)
                setPrecioMaximo(precioAlto[0])
            } catch (error) {
                console.error("Error al cargar datos:", error);
            } finally {
                setLoading(false);
            }
        }

        datos();
    }, []);

    const [filters, setFilters] = useState<any>({
        categories: [],
        sizes: [],
        colors: [],
        minPrice: precioMinimo,
        maxPrice: precioMaximo,
        sortBy: 'nombre A-Z'
    });

    function sortProducts(products: any, sortBy: any) {
        const sorted = [...products];

        switch (sortBy) {
            case "precioMenor":
                return sorted.sort((a, b) => a.precio - b.precio);

            case "precioMayor":
                return sorted.sort((a, b) => b.precio - a.precio);

            case "nombre A-Z":
                return sorted.sort((a, b) =>
                    a.nombre.localeCompare(b.nombre)
                );

            case "nombre Z-A":
                return sorted.sort((a, b) =>
                    b.nombre.localeCompare(a.nombre)
                );

            default:
                return sorted;
        }
    }

    const productsPerPage = 6;
    let filteredProducts;

    if (filters.categories.length === 0 && filters.sizes.length === 0 && filters.colors.length === 0 && filters.maxPrice === 0) {
        filteredProducts = [...productos]
    } else {
        filteredProducts = filterProducts(products, filters);
    }

    filteredProducts = sortProducts(filteredProducts, filters.sortBy);

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = filteredProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    const eliminarProducto = () => { };
    const editarProducto = () => { };
    const verDetalles = () => { };

    useEffect(() => {
        let activo = true;

        const cargarProductos = async () => {
            try {
                setLoadingFiltros(true);

                const data = await obtenerProductoCompletoPorFiltros(
                    filters.categories,
                    filters.sizes,
                    filters.colors,
                    filters.minPrice,
                    filters.maxPrice
                );

                if (activo) {
                    setProducts(data);
                }
            } catch (error) {
                console.error("Error al filtrar productos:", error);
            } finally {
                if (activo) {
                    setLoadingFiltros(false);
                }
            }
        };

        cargarProductos();

        return () => {
            activo = false;
        };
    }, [filters]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    return (
        <>
            <div className="page-container pb-24">
                <HeaderCatalogo opcion={opcion} setOpcion={setOpcion} />

                <div className="flex gap-8 m-8">
                    <div className="w-1/4">
                        <Filtro filters={filters} setFilters={setFilters} />
                    </div>

                    <div className="flex-1">
                        <div className="rounded-xl border border-slate-200 bg-white p-6">
                            {filteredProducts.length === 0 ? (
                                <div className="flex flex-col items-center justify-center gap-2 py-16 text-slate-400">
                                    <Package size={42} strokeWidth={1.5} />

                                    <p className="text-sm font-medium">
                                        No se encontraron productos
                                    </p>

                                    <button onClick={() => setFilters({ categories: [], sizes: [], colors: [], minPrice: precioMinimo, maxPrice: 0 })} className="mt-3 text-xs underline">
                                        Limpiar filtros
                                    </button>
                                </div>
                            ) : (
                                <>
                                    {loading || loadingFiltros ? (
                                        <SkeletonCatalogo cantidad={8} />
                                    ) : (
                                        <>
                                            <div className="mb-6 text-sm text-slate-500">
                                                Mostrando {filteredProducts.length} productos
                                            </div>

                                            <Productos items={currentProducts} isAdmin={false} eliminarProducto={eliminarProducto} editarProducto={editarProducto} verDetalles={verDetalles} />

                                            {totalPages > 1 && (
                                                <div className="mt-10 flex items-center justify-center gap-2">

                                                    <button onClick={() => setCurrentPage(prev => prev - 1)} disabled={currentPage === 1} className="px-4 py-2 border border-sara-line text-sm hover:bg-sara-ink hover:text-white disabled:opacity-30 disabled:cursor-not-allowed">
                                                        Anterior
                                                    </button>

                                                    {Array.from(
                                                        { length: totalPages },
                                                        (_, index) => (
                                                            <button key={index} onClick={() => setCurrentPage(index + 1)}
                                                                className={`h-9 w-9 border text-sm transition-colors ${currentPage === index + 1
                                                                    ? "bg-sara-ink text-white border-sara-ink"
                                                                    : "border-sara-line text-sara-ink hover:bg-sara-sand"
                                                                    }`}>
                                                                {index + 1}
                                                            </button>
                                                        )
                                                    )}

                                                    <button onClick={() => setCurrentPage(prev => prev + 1)} disabled={currentPage === totalPages} className="px-4 py-2 border border-sara-line text-sm hover:bg-sara-ink hover:text-white disabled:opacity-30 disabled:cursor-not-allowed">
                                                        Siguiente
                                                    </button>

                                                </div>
                                            )}

                                            <p className="mt-4 text-center text-xs text-gray-500">
                                                Mostrando {indexOfFirstProduct + 1}
                                                {" - "}
                                                {indexOfFirstProduct + currentProducts.length}
                                                {" de "}
                                                {filteredProducts.length} productos
                                            </p>
                                        </>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}