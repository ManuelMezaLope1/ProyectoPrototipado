package com.backend.Backend.tablas.intermediarias.productoCategoria.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.productoCategoria.dto.PromocionCategoriaDto;
import com.backend.Backend.tablas.intermediarias.productoCategoria.entidad.PromocionCategoria;

public interface PromocionCategoriaServicio {
    List<PromocionCategoria> guardarPromocionCategoria(List<PromocionCategoriaDto> relaciones);   
}