package com.backend.Backend.tablas.productos.servicio;

import java.util.List;

import org.springframework.web.bind.annotation.PathVariable;

import com.backend.Backend.tablas.productos.dto.CantidadDto;
import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;
import com.backend.Backend.tablas.productos.dto.ProductoDto;
import com.backend.Backend.tablas.productos.entidad.Producto;

public interface ProductoServicio {
    List<ProductoCompletoDto> obtenerTodosLosProductos();
    Producto obtenerProductoPorId(Long id);
    ProductoCompletoDto obtenerProductoCompletoPorId(@PathVariable Long id);
    List<ProductoCompletoDto> obtenerProductosFiltrados(List<String> categorias, List<String> tallas, List<String> colores, Double precioVentaInicial, Double precioVentaFinal);

    Producto guardarProducto(ProductoDto producto);

    Producto actualizarProducto(Long id, ProductoDto detallesProducto);
    Producto actualizarCantidadProducto(Long id, CantidadDto detallesProducto);

    void eliminarProducto(Long id);
}