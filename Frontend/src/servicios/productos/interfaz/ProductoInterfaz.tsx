import type { CategoriaInterfaz } from "../../categorias/interfaz/CategoriaInterfaz";
import type { ColeccionInterfaz } from "../../colecciones/interfaz/ColeccionInterfaz";
import type { ImagenInterfaz } from "../../imagenes/interfaz/ImagenInterfaz";
import type { TallaInterfaz } from "../../tallas/interfaz/TallaInterfaz";

export interface ProductoInterfaz{
    id?:number;
    nombre: string;
    precio_compra: number;
    precio_venta: number;
    descripcion: string;
    categoria: CategoriaInterfaz;
    material: string;
    coleccion: ColeccionInterfaz;
    productoTalla: TallaInterfaz[];
    productoImagen: ImagenInterfaz[];
}

export interface ProductoRequest {
    nombre: string;
    precio_compra: number;
    precio_venta: number;
    descripcion: string;
    categoriaId: any;
    material: string;
    coleccionId: any;
    productoTallaIds: number[];
    productoImagenIds: number[];
}

export interface ProductoCompleto{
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
}

