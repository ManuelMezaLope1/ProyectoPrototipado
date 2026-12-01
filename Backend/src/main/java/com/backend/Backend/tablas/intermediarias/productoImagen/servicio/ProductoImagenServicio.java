package com.backend.Backend.tablas.intermediarias.productoImagen.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.productoImagen.dto.ProductoImagenDto;
import com.backend.Backend.tablas.intermediarias.productoImagen.entidad.ProductoImagen;

public interface ProductoImagenServicio {
    List<ProductoImagen> guardarProductoImagen(List<ProductoImagenDto> relaciones);
    void eliminarPorProducto(Long productoId);
}