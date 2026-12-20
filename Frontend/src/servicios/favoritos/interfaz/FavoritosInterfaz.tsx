import type { UsuarioInterfaz } from "../../auth/interfaz/UsuarioInterfaz";
import type { ProductoInterfaz } from "../../productos/interfaz/ProductoInterfaz";

export interface FavoritosInterfaz{
    id?: number;
    usuario: UsuarioInterfaz;
    producto: ProductoInterfaz;
}

export interface FavoritosRequest{
    usuarioId: any;
    productoId: any;
}