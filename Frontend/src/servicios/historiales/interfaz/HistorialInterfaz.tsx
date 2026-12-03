import type { UsuarioInterfaz } from "../../auth/interfaz/UsuarioInterfaz";
import type { DistritoInterfaz } from "../../direcciones/interfaz/DireccionInterfaz";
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
    cantidadActual: number;
}

export interface HistorialInterfaz{
    id?: number;
    fecha: string;
    tipo: string;
    cantidad_productos: number;
    total: number;
}

export interface HistorialRequest{
    fecha: string;
    tipo: string;
    cantidad_productos: number;
    total: number;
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

export interface ProductoEntradaRequest{
    productpId: number;
    cantidad: number;
    total: number;
}

export interface VentaInterfaz{
    id?: number;
    usuarioId: UsuarioInterfaz;
    direccion: string;
    metodoPagoId: DistritoInterfaz;
    fecha: string;
}

export interface VentaRequest{
    id?: number;
    usuarioId: any;
    direccion: string;
    metodoPagoId: any;
    fecha: string;
}

export interface HistorialSalidaInterfaz{
    id?: number;
    historial: HistorialInterfaz;
    producto: ProductoInterfaz;
    venta: VentaInterfaz;
    cantidad: number;
    total: number;
}

export interface HistorialSalidaRequest{
    id?: number;
    historial: any;
    producto: any;
    venta: any;
    cantidad: number;
    total: number;
}