import type { ColeccionInterfaz, ColeccionRequest } from "./interfaz/ColeccionInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerColeccion(): Promise<ColeccionInterfaz[]> {
    const response = await fetch(
        `${API_URL}/api/v1/public/colecciones`
    );

    if (!response.ok) {
        throw new Error("No se pudieron obtener las colecciones.");
    }

    return response.json();
}

export async function registrarColeccion( coleccion: ColeccionRequest ): Promise<ColeccionInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/colecciones`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(coleccion),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo registrar la colección.");
    }

    return response.json();
}

export async function actualizarColeccionApi( id: number, coleccion: ColeccionRequest ): Promise<ColeccionInterfaz> {
    const response = await fetch(
        `${API_URL}/api/v1/public/colecciones/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(coleccion),
        }
    );

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo actualizar la colección.");
    }

    return response.json();
}

export async function eliminarColeccionApi(id: number): Promise<void> {
    const response = await fetch(
        `${API_URL}/api/v1/public/colecciones/${id}`,
        {
            method: "DELETE",
        }
    );

    if (!response.ok) {
        throw new Error("No se pudo eliminar la colección.");
    }
}