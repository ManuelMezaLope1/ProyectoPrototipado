import type { DetallesProductos, HistorialInterfaz, HistorialRequest, ProductoCategoriaInterfaz, VentaRequest } from "./interfaz/HistorialInterfaz";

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

interface ProductoEntradaRegistro {
    productoId: number;
    cantidad: number;
    total: number;
}

export async function registrarHistorialEntrada(historial: HistorialRequest, productos: ProductoEntradaRegistro[]): Promise<HistorialInterfaz> {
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
        throw new Error(mensaje || "No se pudo registrar el historial.");
    }

    const historialRegistrado: HistorialInterfaz = await response.json();

    if (!historialRegistrado.id) {
        throw new Error("No se recibió el ID del historial registrado.");
    }

    const detalles = productos.map((producto) => ({
        historialId: historialRegistrado.id,
        productoId: producto.productoId,
        cantidad: producto.cantidad,
        total: producto.total,
    }));

    const responseDetalles = await fetch(
        `${API_URL}/api/v1/public/historial-entrada-lote`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(detalles),
        }
    );

    if (!responseDetalles.ok) {
        const mensaje = await responseDetalles.text();
        throw new Error(mensaje || "No se pudieron registrar los detalles.");
    }

    return historialRegistrado;
}


export async function registrarHistorialSalida(
    historial: HistorialRequest,
    venta: VentaRequest,
    productos: ProductoEntradaRegistro[]
): Promise<HistorialInterfaz> {

    // 1. Registrar historial
    console.log("1. Enviando historial:", historial);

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

    const textoHistorial = await response.text();
    console.log("Respuesta historial:", response.status, textoHistorial);

    if (!response.ok) {
        throw new Error(`Error historial: ${textoHistorial}`);
    }

    const historialRegistrado = JSON.parse(textoHistorial);

    if (!historialRegistrado.id) {
        throw new Error("No se recibió el ID del historial.");
    }

    // 2. Registrar venta
    console.log("2. Enviando venta:", venta);

    const responseVentas = await fetch(
        `${API_URL}/api/v1/public/ventas`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(venta),
        }
    );

    const textoVenta = await responseVentas.text();
    console.log("Respuesta venta:", responseVentas.status, textoVenta);

    if (!responseVentas.ok) {
        throw new Error(`Error venta: ${textoVenta}`);
    }

    const ventaRegistrada = JSON.parse(textoVenta);

    if (!ventaRegistrada.id) {
        throw new Error("No se recibió el ID de la venta.");
    }

    // 3. Registrar detalles de salida
    const detallesVenta = productos.map((producto) => ({
        historialId: historialRegistrado.id,
        ventaId: ventaRegistrada.id,
        productoId: producto.productoId,
        cantidad: producto.cantidad,
        total: producto.total,
    }));

    console.log("Detalles:", detallesVenta);
console.log("¿Es un array?", Array.isArray(detallesVenta));
console.log("JSON:", JSON.stringify(detallesVenta));

    console.log("3. Enviando detalles de salida:", detallesVenta);

    const responseDetalles = await fetch(
        `${API_URL}/api/v1/public/historial-salida-lote`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(detallesVenta),
        }
    );

    const textoDetalles = await responseDetalles.text();
    console.log("Respuesta detalles:", responseDetalles.status, textoDetalles);

    if (!responseDetalles.ok) {
        throw new Error(`Error detalles de salida: ${textoDetalles}`);
    }

    return historialRegistrado;
}
