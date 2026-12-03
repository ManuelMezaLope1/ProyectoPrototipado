import type { ProductoCompleto } from "../productos/interfaz/ProductoInterfaz";
import type { FavoritosInterfaz, FavoritosRequest } from "./interfaz/FavoritosInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerFavoritos(usuarioId: number): Promise<ProductoCompleto[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/favoritos?usuarioId=${encodeURIComponent(usuarioId)}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los favoritos.');
    }

    return response.json();
}

export async function verificarFavorito(usuarioId: number, productoId: number): Promise<ProductoCompleto[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/favoritos?usuarioId=${encodeURIComponent(usuarioId)}&productoId=${encodeURIComponent(productoId)}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los favoritos.');
    }

    return response.json();
}

export async function registrarFavorito(fav: FavoritosRequest): Promise<FavoritosInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/favoritos`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(fav),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || 'No se pudo registrar el favorito.');
    }

    return response.json();
}

export async function eliminarFavorito(productoId: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/favoritos/${productoId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar las imágenes del producto.');
    }
}