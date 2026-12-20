import type { CantidadRequest, ProductoCompleto, ProductoInterfaz, ProductoRequest } from "./interfaz/ProductoInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerProductos(): Promise<ProductoCompleto[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/productos`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los productos.');
    }

    return response.json();
}

export async function obtenerProductoCompletoPorId(id: number): Promise<ProductoCompleto[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/productos-completo/${id}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los detalles del producto.');
    }

    return response.json();
}

export async function obtenerProductoCompletoPorFiltros(categorias: string[], tallas: string[], colores: string[], precioVentaInicial: number, precioVentaFinal: number): Promise<ProductoCompleto[]> {
    const params = new URLSearchParams({
        categorias: categorias?.join(","),
        tallas: tallas?.join(","),
        colores: colores?.join(","),
        precioVentaInicial: String(precioVentaInicial),
        precioVentaFinal: String(precioVentaFinal)
    });

    const response = await fetch(
        `${API_URL}/api/v1/public/catalogo?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("No se pudieron obtener los detalles del producto filtros.");
    }

    return response.json();
}

export async function registrarProducto(producto: ProductoRequest): Promise<ProductoInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/productos`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(producto),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo registrar el producto.");
    }

    const productoRegistrado: ProductoInterfaz = await response.json();

    const responseColores = await fetch(
        `${API_URL}/api/v1/public/producto-colores`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.productoColorIds.map((colorId) => ({
                    productoId: productoRegistrado.id,
                    colorId: colorId,
                }))
            ),
        }
    );

    if (!responseColores.ok) {
        const mensaje = await responseColores.text();
        throw new Error(mensaje || "No se pudieron registrar los colores.");
    }

    const responseImagenes = await fetch(
        `${API_URL}/api/v1/public/producto-imagenes`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.productoImagenIds.map((imagenId) => ({
                    productoId: productoRegistrado.id,
                    imagenId: imagenId,
                }))
            ),
        }
    );

    if (!responseImagenes.ok) {
        const mensaje = await responseImagenes.text();
        throw new Error(mensaje || "No se pudieron registrar las imágenes.");
    }

    const responseTallas = await fetch(
        `${API_URL}/api/v1/public/producto-tallas`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.productoTallaIds.map((tallaId) => ({
                    productoId: productoRegistrado.id,
                    tallaId: tallaId,
                }))
            ),
        }
    );

    if (!responseTallas.ok) {
        const mensaje = await responseTallas.text();
        throw new Error(mensaje || "No se pudieron registrar las tallas.");
    }

    return productoRegistrado;
}


export async function actualizarProductoApi(id: number, producto: ProductoRequest): Promise<ProductoInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/productos/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(producto),
    });

    const productoActualizado: ProductoInterfaz = await response.json();

    const responseColores = await fetch(
        `${API_URL}/api/v1/public/producto-colores`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.productoColorIds.map((colorId) => ({
                    productoId: productoActualizado.id,
                    colorId: colorId,
                }))
            ),
        }
    );

    if (!responseColores.ok) {
        const mensaje = await responseColores.text();
        throw new Error(mensaje || "No se pudieron registrar los colores.");
    }

    const responseImagenes = await fetch(
        `${API_URL}/api/v1/public/producto-imagenes`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.productoImagenIds.map((imagenId) => ({
                    productoId: productoActualizado.id,
                    imagenId: imagenId,
                }))
            ),
        }
    );

    if (!responseImagenes.ok) {
        const mensaje = await responseImagenes.text();
        throw new Error(mensaje || "No se pudieron registrar las imágenes.");
    }

    const responseTallas = await fetch(
        `${API_URL}/api/v1/public/producto-tallas`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.productoTallaIds.map((tallaId) => ({
                    productoId: productoActualizado.id,
                    tallaId: tallaId,
                }))
            ),
        }
    );

    if (!responseTallas.ok) {
        throw new Error('No se pudo actualizar el producto.');
    }

    return productoActualizado;
}

export async function actualizarCantidadProducto(id: number, cantidad: CantidadRequest): Promise<ProductoInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/productos-cantidad/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(cantidad),
    });

    return response.json();
}

export async function eliminarProductoApi(id: number): Promise<void> {
    const responseColores = await fetch(`${API_URL}/api/v1/public/productos-colores/${id}`, {
        method: 'DELETE',
    });

    const responseImagenes = await fetch(`${API_URL}/api/v1/public/productos-imagenes/${id}`, {
        method: 'DELETE',
    });

    const responseTallas = await fetch(`${API_URL}/api/v1/public/productos-tallas/${id}`, {
        method: 'DELETE',
    });

    const response = await fetch(`${API_URL}/api/v1/public/productos/${id}`, {
        method: 'DELETE',
    });

    if (!responseColores.ok) {
        throw new Error('No se pudo eliminar los colores del producto.');
    }

    if (!responseImagenes.ok) {
        throw new Error('No se pudo eliminar las imágenes del producto.');
    }

    if (!responseTallas.ok) {
        throw new Error('No se pudo eliminar las tallas del producto.');
    }

    if (!response.ok) {
        throw new Error('No se pudo eliminar el producto.');
    }
}