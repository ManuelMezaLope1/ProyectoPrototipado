import type { ImagenInterfaz } from "../../imagenes/interfaz/ImagenInterfaz";

export interface ColeccionInterfaz{
    id?: any;
    titulo: string;
    descripcion: string;
    principal: string;
    imagen: ImagenInterfaz
}

export interface ColeccionRequest {
    titulo: string;
    descripcion: string;
    principal: string;
    imagenId: number;
}