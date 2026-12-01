import type { ProductoCompleto } from "../../../../servicios/productos/interfaz/ProductoInterfaz";

const normalize = (text: string = "") =>text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

interface Filtros {
    categorias: string[];
    tallas: string[];
    precioMaximo: number;
    query?: string;
}

export function filterProducts( productos: ProductoCompleto[],
    filtros: Filtros
): ProductoCompleto[] {

    const { categorias, tallas, precioMaximo, query = "" } = filtros;

    const terms = normalize(query).split(/\s+/).filter(Boolean);

    return productos.filter((producto) => {

        // Categorías
        if (
            categorias?.length > 0 &&
            !categorias.some(
                categoria => normalize(categoria) === normalize(producto.categoria)
            )
        ) {
            return false;
        }

        // Tallas
        const tallasProducto = producto.tallas
            .split(",")
            .map(t => normalize(t));

        if (
            tallas?.length > 0 &&
            !tallas.some(talla => tallasProducto.includes(normalize(talla)))
        ) {
            return false;
        }

        // Precio de venta
        if (producto.precioVenta > precioMaximo) {
            return false;
        }

        // Búsqueda por nombre, descripción, categoría y material
        if (terms?.length > 0) {
            const contenido = normalize(
                `${producto.nombre} ${producto.descripcion} ${producto.categoria} ${producto.material}`
            );

            if (!terms.every(term => contenido.includes(term))) {
                return false;
            }
        }

        return true;
    });
}

export function sortProducts(
    productos: ProductoCompleto[],
    sortId: string
): ProductoCompleto[] {

    const copy = [...productos];

    switch (sortId) {
        case "precio-asc":
            return copy.sort((a, b) => a.precioVenta - b.precioVenta);

        case "precio-desc":
            return copy.sort((a, b) => b.precioVenta - a.precioVenta);

        case "nombre":
            return copy.sort((a, b) =>
                a.nombre.localeCompare(b.nombre, "es")
            );

        default:
            return copy;
    }
}