import type { DetallesPromocion, EstadoRequest, PromocionInterfaz, PromocionRequest, TipoPromocionInterfaz } from "./interfaz/PromocionInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerTipoPromociones(): Promise<TipoPromocionInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/tipo-promociones`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los tipos de promociones.');
    }

    return response.json();
}

export async function obtenerPromociones(): Promise<DetallesPromocion[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/promociones`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener las promociones.');
    }

    return response.json();
}

export async function registrarPromocion(promocion: PromocionRequest): Promise<PromocionInterfaz> {

    // 1. Registrar promoción principal
    const response = await fetch(
        `${API_URL}/api/v1/public/promociones`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                nombre: promocion.nombre,
                descuento: promocion.descuento,
                tipoPromocionId: promocion.tipoPromocionId,
                fechaInicio: promocion.fechaInicio,
                fechaFin: promocion.fechaFin
            }),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo registrar la promoción.");
    }

    const promocionRegistrada: PromocionInterfaz =
        await response.json();

    // 2. Registrar relación según el tipo de promoción
    let endpoint = "";
    let datosRelacion: object = {};

    switch (promocion.tipoPromocionId) {

        case 1:
            endpoint = "/api/v1/public/promocion-colecciones";

            datosRelacion = [{
                promocionId: promocionRegistrada.id,
                coleccionId: promocion.coleccionId
            }];
            break;

        case 2:
            endpoint = "/api/v1/public/promocion-categorias";

            datosRelacion = {
                promocionId: promocionRegistrada.id,
                categoriaId: promocion.categoriaId
            };
            break;

        case 3:
            endpoint = "/api/v1/public/promocion-productos";

            datosRelacion = {
                promocionId: promocionRegistrada.id,
                productoIds: promocion.productoIds
            };
            break;

        default:
            throw new Error("Tipo de promoción no válido.");
    }

    // 3. Enviar relación
    const responseRelacion = await fetch(
        `${API_URL}${endpoint}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(datosRelacion),
        }
    );

    if (!responseRelacion.ok) {
        const mensaje = await responseRelacion.text();
        throw new Error(
            mensaje || "No se pudo registrar la relación de la promoción."
        );
    }

    return promocionRegistrada;
}

export async function actualizarEstadoPromocion(id: number, estadoPromocion: EstadoRequest): Promise<PromocionInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/promociones-estado/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(estadoPromocion),
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar el estado de la promoción.');
    }

    return response.json();
}

export async function eliminarPromocionApi(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/promociones/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar las imágenes del producto.');
    }
}