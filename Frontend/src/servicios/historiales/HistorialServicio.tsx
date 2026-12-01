import type { DetallesProductos, HistorialCompleto, HistorialInterfaz, HistorialRequest, ProductoCategoriaInterfaz } from "./interfaz/HistorialInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerProductosPorCategoria(categoriaId: number): Promise<ProductoCategoriaInterfaz[]> {

    const url = `${API_URL}/api/v1/public/producto-categoria?categoriaId=${categoriaId}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            const mensaje = await response.text();

            console.error("Respuesta del servidor:", mensaje);

            throw new Error(
                `Error HTTP ${response.status}: ${mensaje}`
            );
        }

        return await response.json();

    } catch (error) {
        console.error("Error al consultar productos:", error);
        throw error;
    }
}

export async function obtenerDetallesProductos(productoId: number): Promise<DetallesProductos[]> {

    const url = `${API_URL}/api/v1/public/detalles-producto?productoId=${productoId}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            const mensaje = await response.text();

            console.error("Respuesta del servidor:", mensaje);

            throw new Error(
                `Error HTTP ${response.status}: ${mensaje}`
            );
        }

        return await response.json();

    } catch (error) {
        console.error("Error al consultar los detalles del producto:", error);
        throw error;
    }
}

/*
export async function registrarProducto(historial: HistorialRequest): Promise<HistorialInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/historial`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(historial),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo registrar el producto.");
    }

    const historialRegistrado: HistorialInterfaz = await response.json();

    const responseImagenes = await fetch(
        `${API_URL}/api/v1/public/historial-entrada-lote`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(
                producto.Ids.map((imagenId) => ({
                    historialId: historialRegistrado.id,
                    productoId: imagenId,
                    cantidad: cantidad,
                    total: total
                }))
            ),
        }
    );

    if (!responseImagenes.ok) {
        const mensaje = await responseImagenes.text();
        throw new Error(mensaje || "No se pudieron registrar las imágenes.");
    }

    return historialRegistrado;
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
}*/