package com.backend.Backend.tablas.intermediarias.productoTalla.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.productoTalla.dto.ProductoTallaDto;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;

public interface ProductoTallaServicio {
    List<ProductoTalla> guardarProductoTalla(List<ProductoTallaDto> relaciones);
    void eliminarPorProducto(Long productoId);
}