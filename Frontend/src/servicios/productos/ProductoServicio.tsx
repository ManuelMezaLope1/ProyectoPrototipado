import type { ProductoCompleto, ProductoInterfaz, ProductoRequest } from "./interfaz/ProductoInterfaz";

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

export async function eliminarProductoApi(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/productos-imagenes/${id}`, {
        method: 'DELETE',
    });

    const responseUno = await fetch(`${API_URL}/api/v1/public/productos-tallas/${id}`, {
        method: 'DELETE',
    });

    const responseDos = await fetch(`${API_URL}/api/v1/public/productos/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar las imágenes del producto.');
    }

    if (!responseUno.ok) {
        throw new Error('No se pudo eliminar las tallas del producto.');
    }

    if (!responseDos.ok) {
        throw new Error('No se pudo eliminar el producto.');
    }
}