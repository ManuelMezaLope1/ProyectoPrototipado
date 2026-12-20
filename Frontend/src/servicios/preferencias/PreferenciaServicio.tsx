import type { PreferenciaColorCompleto, PreferenciaColorInterfaz, PreferenciaColorRequest, PreferenciaTallaCompleto, PreferenciaTallaInterfaz, PreferenciaTallaRequest } from "./interfaz/PreferenciaInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerPreferenciaTalla(usuarioId: any): Promise<PreferenciaTallaCompleto[]> {
    const responseTalla = await fetch(
        `${API_URL}/api/v1/public/preferencia-tallas?usuarioId=${usuarioId}`,
    );

    if (!responseTalla.ok) {
        const mensaje = await responseTalla.text();
        throw new Error(mensaje || 'No se pudo obtener las tallas.');
    }

    return responseTalla.json();
}

export async function registrarPreferenciaTalla(prefTalla: PreferenciaTallaRequest[]): Promise<PreferenciaTallaInterfaz[]> {
    const responseTalla = await fetch(
        `${API_URL}/api/v1/public/preferencia-tallas`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(prefTalla),
        }
    );

    if (!responseTalla.ok) {
        const mensaje = await responseTalla.text();
        throw new Error(mensaje || 'No se pudo registrar las tallas.');
    }

    return responseTalla.json();
}

export async function obtenerPreferenciaColor(usuarioId: any): Promise<PreferenciaColorCompleto[]> {
    const responseColor= await fetch(
        `${API_URL}/api/v1/public/preferencia-colores?usuarioId=${usuarioId}`
    );

    if (!responseColor.ok) {
        const mensaje = await responseColor.text();
        throw new Error(mensaje || 'No se pudo obtener los colores.');
    }

    return responseColor.json();
}

export async function registrarPreferenciaColor(prefColor: PreferenciaColorRequest[]): Promise<PreferenciaColorInterfaz[]> {
    const responseColor= await fetch(
        `${API_URL}/api/v1/public/preferencia-colores`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(prefColor),
        }
    );

    if (!responseColor.ok) {
        const mensaje = await responseColor.text();
        throw new Error(mensaje || 'No se pudo registrar los colores.');
    }

    return responseColor.json();
}