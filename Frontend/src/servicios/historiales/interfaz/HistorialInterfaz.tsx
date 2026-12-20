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

export interface ProductoEntradaRegistro {
    productoId: number;
    cantidad: number;
    total: number;
}

export interface ProductoEntradaRequest{
    productoId: number;
    cantidad: number;
    total: number;
}

export interface DetallesHistorialEntrada{
    id: any;
    nombre: string;
    categoria: string;
    cantidad: number;
    total: number;
    imagenes: string;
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

export interface DetallesHistorialSalida{
    id: any;
    nombre: string;
    categoria: string;
    cantidad: number;
    total: number;
    imagenes: string;
    metodoPago: string;
    direccion: string;
    usuario: string;
    estadoVenta: string;
    username: string;
}

export interface PedidoInterfaz{
    id?: number;
    direccion: string;
    fecha: string;
    metodoPago: string;
    estadoVenta: string;
    usuarioId: any;
    cantidadProductos: number;
    total: number;
    productoId: any;
    imagenesIds: any;
    imagenes: string;
}

export interface PrincipalHistorial{
    id: number;
    fecha: string;
    total: number;
    cantidadProductos: number;
    cantidadUnidades: number;
}