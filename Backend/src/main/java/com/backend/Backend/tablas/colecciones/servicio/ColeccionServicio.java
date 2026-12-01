package com.backend.Backend.tablas.colecciones.servicio;

import java.util.List;

import com.backend.Backend.tablas.colecciones.dto.ColeccionDto;
import com.backend.Backend.tablas.colecciones.entidad.Coleccion;

public interface ColeccionServicio {
    List<Coleccion> listarTodasLasColecciones();
    Coleccion obtenerColeccionPorId(Long id);

    Coleccion guardarColeccion(ColeccionDto coleccion);

    Coleccion actualizarColeccion(Long id, ColeccionDto detallesColeccion);

    void eliminarColeccion(Long id);
}