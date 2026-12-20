package com.backend.Backend.tablas.intermediarias.promocionProducto.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.promocionProducto.dto.PromocionProductoDto;
import com.backend.Backend.tablas.intermediarias.promocionProducto.entidad.PromocionProducto;

public interface PromocionProductoServicio {
    List<PromocionProducto> guardarPromocionProducto(List<PromocionProductoDto> relaciones);
}