import type { DetallesHistorialEntrada, DetallesHistorialSalida, DetallesProductos, HistorialInterfaz, HistorialRequest, PedidoInterfaz, PrincipalHistorial, ProductoCategoriaInterfaz, ProductoEntradaRegistro, VentaRequest } from "./interfaz/HistorialInterfaz";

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

export async function obtenerPrincipalHistorialEntrada(): Promise<PrincipalHistorial[]> {
    const url = `${API_URL}/api/v1/public/principal-historial-entrada`;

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
        console.error("Error al consultar los detalles principales de la entrada:", error);
        throw error;
    }
}

export async function obtenerDetallesHistorialEntrada(historialId: number): Promise<DetallesHistorialEntrada[]> {
    const url = `${API_URL}/api/v1/public/historial-entrada-detalles?historialId=${historialId}`;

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
        console.error("Error al consultar los detalles de la entrada:", error);
        throw error;
    }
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

export async function obtenerPrincipalHistorialSalida(): Promise<PrincipalHistorial[]> {
    const url = `${API_URL}/api/v1/public/principal-historial-salida`;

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
        console.error("Error al consultar los detalles principales de la salida:", error);
        throw error;
    }
}

export async function obtenerDetallesHistorialSalida(historialId: number): Promise<DetallesHistorialSalida[]> {
    const url = `${API_URL}/api/v1/public/historial-salida-detalles?historialId=${historialId}`;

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
        console.error("Error al consultar los detalles de la salida:", error);
        throw error;
    }
}

export async function registrarHistorialSalida(historial: HistorialRequest, venta: VentaRequest, productos: ProductoEntradaRegistro[]): Promise<HistorialInterfaz> {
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

    const detallesVenta = productos.map((producto) => ({
        historialId: historialRegistrado.id,
        ventaId: ventaRegistrada.id,
        productoId: producto.productoId,
        cantidad: producto.cantidad,
        total: producto.total,
    }));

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

    if (!responseDetalles.ok) {
        throw new Error(`Error detalles de salida: ${textoDetalles}`);
    }

    return historialRegistrado;
}

export async function obtenerPedidos(usuarioId: number): Promise<PedidoInterfaz[]> {
    const url = `${API_URL}/api/v1/public/pedidos?usuarioId=${usuarioId}`;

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
        console.error("Error al consultar los pedidos:", error);
        throw error;
    }
}