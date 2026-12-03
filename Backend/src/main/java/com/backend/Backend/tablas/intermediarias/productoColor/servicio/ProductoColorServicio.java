package com.backend.Backend.tablas.intermediarias.productoColor.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.productoColor.dto.ProductoColorDto;
import com.backend.Backend.tablas.intermediarias.productoColor.entidad.ProductoColor;

public interface ProductoColorServicio {
    List<ProductoColor> guardarProductoColor(List<ProductoColorDto> relaciones);
    void eliminarPorProducto(Long productoId);   
}