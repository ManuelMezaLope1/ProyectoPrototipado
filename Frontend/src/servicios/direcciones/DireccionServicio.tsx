import type { DireccionCompleta, DireccionInterfaz, DireccionRequest, DistritoInterfaz } from "./interfaz/DireccionInterfaz";

const API_URL = import.meta.env.VITE_API_URL;


export async function obtenerDistritos(): Promise<DistritoInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/distritos`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los distritos.');
    }

    return response.json();
}

export async function obtenerDirecciones(usuarioId: number): Promise<DireccionCompleta[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/direcciones?usuarioId=${usuarioId}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los distritos.');
    }

    return response.json();
}

export async function registrarDireccion(direccion: DireccionRequest): Promise<DireccionInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/direcciones`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(direccion),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || 'No se pudo registrar la dirección.');
    }

    return response.json();
}

export async function obtenerDireccionCompletoPorId(id: number): Promise<DireccionRequest[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/direccion/${id}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los detalles del producto.');
    }

    return response.json();
}

export async function actualizarDireccionApi(id: number, direccion: DireccionInterfaz): Promise<DireccionInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/direcciones/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(direccion),
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar la dirección.');
    }

    return response.json();
}

export async function eliminarDireccionApi(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/direcciones/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar la direccion.');
    }
}