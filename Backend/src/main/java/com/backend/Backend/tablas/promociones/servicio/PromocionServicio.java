package com.backend.Backend.tablas.promociones.servicio;

import java.util.List;

import com.backend.Backend.tablas.promociones.dto.DetallesPromocionDto;
import com.backend.Backend.tablas.promociones.dto.EstadoDto;
import com.backend.Backend.tablas.promociones.dto.PromocionDto;
import com.backend.Backend.tablas.promociones.entidad.Promocion;

public interface PromocionServicio {
    List<DetallesPromocionDto> obtenerTodasLasPromociones();
    Promocion obtenerPromocionPorId(Long id);

    Promocion guardarPromocion(PromocionDto producto);

    Promocion actualizarPromocion(Long id, PromocionDto detallesProducto);
    Promocion actualizarEstadoPromocion(Long id, EstadoDto detallesPromocion);
    
    void eliminarPromocion(Long id);
}