import type { TallaInterfaz } from "./interfaz/TallaInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerTallas(): Promise<TallaInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/tallas`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener las tallas.');
    }

    return response.json();
}

export async function obtenerTallasPorTipo(tipoTalla: string): Promise<TallaInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/tallas-tipo?tipoTalla=${encodeURIComponent(tipoTalla)}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener las tallas.');
    }

    return response.json();
}

export async function registrarTalla(talla: Omit<TallaInterfaz, 'id'>): Promise<TallaInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/tallas`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(talla),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || 'No se pudo registrar la talla.');
    }

    return response.json();
}

export async function actualizarTalla(id: number, talla: TallaInterfaz): Promise<TallaInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/tallas/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(talla),
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar la talla.');
    }

    return response.json();
}

export async function eliminarTallaApi(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/tallas/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar la talla.');
    }
}