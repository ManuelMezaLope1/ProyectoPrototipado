import type { ProductoInterfaz } from "../../productos/interfaz/ProductoInterfaz";

export interface ProductoCategoriaInterfaz{
    productoId: number;
    nombre: string;
    categoriaId: number;
    categoria: string;
}

export interface DetallesProductos{
    productoId: number;
    nombre: string;
    imagenes: string;
    precioCompra: number;
}

export interface HistorialInterfaz{
    id?: number;
    fecha: string;
    tipo: string;
    cantidad_productos: number;
    total: number;
}

export interface HistorialRequest{

}

export interface HistorialEntradaInterfaz{
    id?: number;
    historial: HistorialInterfaz;
    producto: ProductoInterfaz;
    cantidad: number;
    total: number;
}

export interface HistorialEntradaRequest{
    id?: number;
    historial: any;
    producto: any;
    cantidad: number;
    total: number;
}

export interface HistorialCompleto{

}