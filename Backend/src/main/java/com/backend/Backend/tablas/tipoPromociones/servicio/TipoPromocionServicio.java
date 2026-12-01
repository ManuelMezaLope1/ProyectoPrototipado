package com.backend.Backend.tablas.tipoPromociones.servicio;

import java.util.List;

import com.backend.Backend.tablas.tipoPromociones.entidad.TipoPromocion;

public interface TipoPromocionServicio {
    List<TipoPromocion> obtenerTodosLosTiposPromociones();
}