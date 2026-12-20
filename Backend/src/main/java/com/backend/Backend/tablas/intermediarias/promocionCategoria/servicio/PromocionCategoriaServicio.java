package com.backend.Backend.tablas.intermediarias.promocionCategoria.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.promocionCategoria.dto.PromocionCategoriaDto;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.entidad.PromocionCategoria;

public interface PromocionCategoriaServicio {
    List<PromocionCategoria> guardarPromocionCategoria(List<PromocionCategoriaDto> relaciones);   
}