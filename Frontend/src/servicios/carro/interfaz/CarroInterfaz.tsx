import type { UsuarioInterfaz } from "../../auth/interfaz/UsuarioInterfaz";
import type { ProductoInterfaz } from "../../productos/interfaz/ProductoInterfaz";

export interface CarroInterfaz{
    id?: number;
    usuario: UsuarioInterfaz;
    producto: ProductoInterfaz;
    tallas_seleccionadas: string;
    colores_seleccionados: string;
}

export interface CarroRequest{
    usuarioId: any;
    productoId: any;
    tallasSeleccionadas: string;
    coloresSeleccionados: string;
}

export interface CarroCompleto{
    id?:number
    nombre: string;
    precioCompra: number;
    precioVenta: number;
    descripcion: string;
    categoriaId: number;
    categoria: string;
    cantidad: number;
    material: string;
    coleccionId: number;
    coleccion: string;
    tallasIds: string;
    tallas: string;
    imagenesIds: string;
    imagenes: string;
    coloresIds: string;
    colores: string;
    hexs: string;
    tallasSeleccionadas: string;
    coloresSeleccionados: string;
}