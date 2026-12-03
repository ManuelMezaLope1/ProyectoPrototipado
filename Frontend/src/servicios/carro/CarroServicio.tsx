import type { DistritoInterfaz } from "../direcciones/interfaz/DireccionInterfaz";
import type { CarroCompleto, CarroInterfaz, CarroRequest } from "./interfaz/CarroInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerCarro(usuarioId: number): Promise<CarroCompleto[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/carro?usuarioId=${encodeURIComponent(usuarioId)}`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los carros.');
    }

    return response.json();
}

export async function obtenerMetodoPago(): Promise<DistritoInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/metodo-pago`
    );

    if (!response.ok) {
        throw new Error('No se pudieron obtener los métodos de pago.');
    }

    return response.json();
}

export async function registrarCarro(car: CarroRequest): Promise<CarroInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/carro`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(car),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || 'No se pudo registrar el carro.');
    }

    return response.json();
}

export async function eliminarCarroPorProductoApi(productoId: number): Promise<void> {
    const response = await fetch(`${API_URL}/api/v1/public/carro/${productoId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('No se pudo eliminar el carro.');
    }
}