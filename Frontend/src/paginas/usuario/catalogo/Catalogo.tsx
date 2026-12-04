import { useEffect, useState } from "react";
import Productos from "./partes/Productos";
import { PRICE_RANGE } from "./variable/ProductVariable";
import { Package } from "lucide-react";
import Filtro from "./partes/Filtro";
import HeaderCatalogo from "./partes/HeaderCatalogo";
import { obtenerProductos } from "../../../servicios/productos/ProductoServicio";
import type { ProductoCompleto } from "../../../servicios/productos/interfaz/ProductoInterfaz";
import { filterProducts } from "./variable/FilterProductsVariable";

export default function Catalogo() {

    const [products, setProducts] = useState<ProductoCompleto[]>([]);
    const [currentPage, setCurrentPage] = useState(1);

    const [filters, setFilters] = useState<any>({
        categories: [],
        sizes: [],
        maxPrice: PRICE_RANGE.max
    });

    const productsPerPage = 6;

    // Obtener productos filtrados
    const filteredProducts = filterProducts(products, filters);

    // Paginación sobre los productos filtrados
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

    const handleCategoriaChange = (categoria: string) =>
    setFilters((prev: any) => ({
        ...prev,
        categories: prev.categories.includes(categoria)
            ? prev.categories.filter((c: string) => c !== categoria)
            : [...prev.categories, categoria],
    }));

const handleTallaChange = (talla: string) =>
    setFilters((prev: any) => ({
        ...prev,
        sizes: prev.sizes.includes(talla)
            ? prev.sizes.filter((t: string) => t !== talla)
            : [...prev.sizes, talla],
    }));

const handlePrecioChange = (precio: number) =>
    setFilters((prev: any) => ({ ...prev, maxPrice: precio }));

const handleReset = () =>
    setFilters({ categories: [], sizes: [], maxPrice: PRICE_RANGE.max });
    // Cargar productos
    useEffect(() => {
        async function cargarDatos() {
            try {
                const dataProductos = await obtenerProductos();
                setProducts(dataProductos);
            } catch (error) {
                console.error("Error al cargar productos:", error);
            }
        }

        cargarDatos();
    }, []);

    // Reiniciar página cuando cambien los filtros
    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    return (
        <>
            <div className="page-container pb-24">

                <HeaderCatalogo />

                <div className="flex gap-8 m-8">

                    {/* FILTROS */}
                    <div className="w-1/4">
                        <Filtro
                            filters={filters}
                            setFilters={setFilters}
                        />
                    </div>

                    {/* PRODUCTOS */}
                    <div className="flex-1">

                        <div className="rounded-xl border border-slate-200 bg-white p-6">

                            {filteredProducts.length === 0 ? (
                                <div className="flex flex-col items-center justify-center gap-2 py-16 text-slate-400">

                                    <Package size={42} strokeWidth={1.5} />

                                    <p className="text-sm font-medium">
                                        No se encontraron productos
                                    </p>

                                    <button
                                        onClick={() => setFilters({
                                            categories: [],
                                            sizes: [],
                                            maxPrice: PRICE_RANGE.max
                                        })}
                                        className="mt-3 text-xs underline"
                                    >
                                        Limpiar filtros
                                    </button>

                                </div>
                            ) : (
                                <>
                                    <div className="mb-6 text-sm text-slate-500">
                                        Mostrando {filteredProducts.length} productos
                                    </div>

                                    <Productos
                                        items={currentProducts}
                                        isAdmin={false}
                                        eliminarProducto={eliminarProducto}
                                        editarProducto={editarProducto}
                                        verDetalles={verDetalles}
                                    />

                                    {/* PAGINACIÓN */}
                                    {totalPages > 1 && (
                                        <div className="mt-10 flex items-center justify-center gap-2">

                                            <button
                                                onClick={() => setCurrentPage(prev => prev - 1)}
                                                disabled={currentPage === 1}
                                                className="px-4 py-2 border border-sara-line text-sm hover:bg-sara-ink hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                                            >
                                                Anterior
                                            </button>

                                            {Array.from(
                                                { length: totalPages },
                                                (_, index) => (
                                                    <button
                                                        key={index}
                                                        onClick={() => setCurrentPage(index + 1)}
                                                        className={`h-9 w-9 border text-sm transition-colors ${
                                                            currentPage === index + 1
                                                                ? "bg-sara-ink text-white border-sara-ink"
                                                                : "border-sara-line text-sara-ink hover:bg-sara-sand"
                                                        }`}
                                                    >
                                                        {index + 1}
                                                    </button>
                                                )
                                            )}

                                            <button
                                                onClick={() => setCurrentPage(prev => prev + 1)}
                                                disabled={currentPage === totalPages}
                                                className="px-4 py-2 border border-sara-line text-sm hover:bg-sara-ink hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                                            >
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

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}