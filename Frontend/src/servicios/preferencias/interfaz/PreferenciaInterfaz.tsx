import type { UsuarioInterfaz } from "../../auth/interfaz/UsuarioInterfaz";
import type { ColorInterfaz } from "../../colores/interfaz/ColorInterfaz";
import type { TallaInterfaz } from "../../tallas/interfaz/TallaInterfaz";

export interface PreferenciaTallaInterfaz{
    id?: number;
    usuario: UsuarioInterfaz;
    talla: TallaInterfaz;
}

export interface PreferenciaTallaRequest{
    usuarioId: any;
    tallaId: any;
}

export interface PreferenciaColorInterfaz{
    id?: number;
    usuario: UsuarioInterfaz;
    color: ColorInterfaz;
}

export interface PreferenciaColorRequest{
    usuarioId: any;
    colorId: any;
}

export interface PreferenciaTallaCompleto{
    tallaId: any;
}

export interface PreferenciaColorCompleto{
    colorId: any;
}