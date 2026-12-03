import type { UsuarioInterfaz } from "../../auth/interfaz/UsuarioInterfaz";

export interface DistritoInterfaz{
    id?: number;
    nombre: string;
}

export interface DireccionInterfaz{
    id?: number;
    nombre: string;
    distritoId: DistritoInterfaz;
    direccion: string;
    usuarioId: UsuarioInterfaz
}

export interface DireccionRequest{
    id?: number;
    nombre: string;
    distritoId: number;
    direccion: string;
    usuarioId: number;
}

export interface DireccionCompleta{
    id: number;
    nombre: string;
    distritoId: number;
    distrito: string;
    direccion: string;
}