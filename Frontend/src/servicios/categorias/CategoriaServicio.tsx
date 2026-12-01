import type { CategoriaInterfaz } from "./interfaz/CategoriaInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerCategorias(): Promise<CategoriaInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/categorias`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener las categorías.');
    }

    return response.json();
}

export async function registrarCategoria(categoria: Omit<CategoriaInterfaz, 'id'>): Promise<CategoriaInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/categorias`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(categoria),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || 'No se pudo registrar la categoría.');
    }

    return response.json();
}

export async function actualizarCategoria(id: number, categoria: CategoriaInterfaz): Promise<CategoriaInterfaz> {
    const response = await fetch(`${API_URL}/api/v1/public/categorias/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(categoria),
    });

    if (!response.ok) {
        throw new Error('No se pudo actualizar la categoría.');
    }

    return response.json();
}

export async function eliminarCategoriaApi(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/categorias/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar la categoría.');
    }
}