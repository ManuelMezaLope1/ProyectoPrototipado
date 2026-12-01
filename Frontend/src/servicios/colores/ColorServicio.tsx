import type { ColorInterfaz } from "./interfaz/ColorInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerColores(): Promise<ColorInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/colores`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los colores.');
    }

    return response.json();
}

export async function registrarColor(color: Omit<ColorInterfaz, 'id'>): Promise<ColorInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/colores`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(color),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || 'No se pudo registrar el color.');
    }

    return response.json();
}

export async function actualizarColor(id: number, color: ColorInterfaz): Promise<ColorInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/colores/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(color),
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar el color.');
    }

    return response.json();
}

export async function eliminarColorApi(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/colores/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar el color.');
    }
}