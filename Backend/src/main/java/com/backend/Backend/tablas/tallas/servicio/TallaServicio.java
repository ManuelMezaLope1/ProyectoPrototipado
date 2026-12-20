package com.backend.Backend.tablas.tallas.servicio;

import java.util.List;

import com.backend.Backend.tablas.tallas.dto.TallaDto;
import com.backend.Backend.tablas.tallas.entidad.Talla;

public interface TallaServicio {
    List<TallaDto> obtenerTodasLasTallas();
    List<TallaDto> obtenerTodasLasTallasPorTipo(String tipoTalla);
    Talla obtenerTallaPorId(Long id);

    Talla guardarTalla(Talla talla);

    Talla actualizarTalla(Long id, Talla detallesTalla);

    void eliminarTalla(Long id);   
}