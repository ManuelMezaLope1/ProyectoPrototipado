package com.backend.Backend.tablas.historiales.servicio;

import java.util.List;

import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.historiales.dto.DetallesProductosDto;
import com.backend.Backend.tablas.historiales.dto.HistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.HistorialSalidaDto;
import com.backend.Backend.tablas.historiales.dto.ProductoCategoriaDto;
import com.backend.Backend.tablas.historiales.entidad.Historial;
import com.backend.Backend.tablas.historiales.entidad.HistorialEntrada;
import com.backend.Backend.tablas.historiales.entidad.HistorialSalida;

public interface HistorialServicio {
     List<ProductoCategoriaDto> obtenerProductoPorCategoria(Long categoriaId);
     List<DetallesProductosDto> obtenerDetallesProducto(Long productoId);
    List<Historial> obtenerHistorial();
    List<HistorialEntrada> obtenerHistorialEntrada();

    Historial guardarHistorial(@RequestBody Historial historial);
    List<HistorialEntrada> guardarEntradaLote(@RequestBody List<HistorialEntradaDto> relaciones);
    List<HistorialSalida> guardarSalidaLote(@RequestBody List<HistorialSalidaDto> relaciones);
}