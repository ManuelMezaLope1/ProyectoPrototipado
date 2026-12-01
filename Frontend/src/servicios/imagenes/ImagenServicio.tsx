import { getToken } from "../auth/AuthServicio";

const API_URL = import.meta.env.VITE_API_URL;
const URL_IMAGENES = `${API_URL}/api/v1/admin/imagenes`;

function obtenerHeaders() {
    const token = getToken();

    if (!token) {
        throw new Error('No existe un token de autenticación. Inicia sesión nuevamente.');
    }

    return {
        Authorization: `Bearer ${token}`,
    };
}

async function verificarRespuesta(response: Response, mensaje: string) {
    if (!response.ok) {
        const detalle = await response.text();

        throw new Error(
            `${mensaje} Código: ${response.status}. ${detalle}`
        );
    }
}

export async function obtenerImagenes() {
    const response = await fetch(URL_IMAGENES, {
        method: 'GET',
        headers: {
            ...obtenerHeaders(),
        },
    });

    await verificarRespuesta(response, 'No se pudieron obtener las imágenes.');

    return response.json();
}

export async function registrarImagen(
    nombre: string,
    tipo: string,
    archivo: File
) {
    const formData = new FormData();

    formData.append('nombre', nombre);
    formData.append('tipo', tipo);
    formData.append('archivo', archivo);

    const response = await fetch(URL_IMAGENES, {
        method: 'POST',
        headers: obtenerHeaders(),
        body: formData,
    });

    await verificarRespuesta(response, 'No se pudo registrar la imagen.');

    return response.json();
}

export async function actualizarImagen(
    id: number,
    nombre: string,
    tipo: string,
    archivo?: File
) {
    const formData = new FormData();

    formData.append('nombre', nombre);
    formData.append('tipo', tipo);

    if (archivo) {
        formData.append('archivo', archivo);
    }

    const response = await fetch(`${URL_IMAGENES}/${id}`, {
        method: 'PUT',
        headers: obtenerHeaders(),
        body: formData,
    });

    await verificarRespuesta(response, 'No se pudo actualizar la imagen.');

    return response.json();
}

export async function eliminarImagenApi(id: number) {
    const response = await fetch(`${URL_IMAGENES}/${id}`, {
        method: 'DELETE',
        headers: obtenerHeaders(),
    });

    await verificarRespuesta(response, 'No se pudo eliminar la imagen.');
}