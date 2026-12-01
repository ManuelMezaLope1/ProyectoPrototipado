package com.backend.Backend.tablas.intermediarias.promocionColeccion.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.promocionColeccion.dto.PromocionColeccionDto;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad.PromocionColeccion;

public interface PromocionColeccionServicio {
    List<PromocionColeccion> guardarPromocionColeccion(List<PromocionColeccionDto> relaciones);
}