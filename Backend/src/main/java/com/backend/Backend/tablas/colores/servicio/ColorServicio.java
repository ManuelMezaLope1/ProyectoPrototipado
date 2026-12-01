package com.backend.Backend.tablas.colores.servicio;

import java.util.List;
import com.backend.Backend.tablas.colores.entidad.Color;

public interface ColorServicio {
    List<Color> obtenerTodosLosColores();
    Color obtenerColorPorId(Long id);

    Color guardarColor(Color color);

    Color actualizarColor(Long id, Color detallesColor);

    void eliminarColor(Long id);
}
