export interface TipoPromocionInterfaz {
    id?: number;
    nombre: string;
}

export interface PromocionInterfaz {
    id?: number;
    nombre: string;
    tipoPromocion: TipoPromocionInterfaz;
    descuento: number;
    fechaInicio: string;
    fechaFin: string;
    estadoPromocion?: string;
}

export interface PromocionRequest {
    id?: number;
    nombre: string;
    tipoPromocionId: number;
    descuento: number;
    fechaInicio: string;
    fechaFin: string;
    estadoPromocion?: string;
    coleccionId?: number[];
    categoriaId?: number | null;
    productoIds?: number[];
}

export interface DetallesPromocion {
    ID: number;
    nombre: string;
    tipoPromocion: TipoPromocionInterfaz;
    descuento: number;
    fechaInicio: string;
    fechaFin: string;
    estadoPromocion?: string;
}

export interface EstadoRequest{
    estadoPromocion: string
}