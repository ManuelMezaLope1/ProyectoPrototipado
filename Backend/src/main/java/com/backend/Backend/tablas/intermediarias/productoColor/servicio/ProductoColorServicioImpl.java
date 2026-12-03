package com.backend.Backend.tablas.intermediarias.productoColor.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.colores.entidad.Color;
import com.backend.Backend.tablas.colores.repositorio.ColorRepositorio;
import com.backend.Backend.tablas.intermediarias.productoColor.dto.ProductoColorDto;
import com.backend.Backend.tablas.intermediarias.productoColor.entidad.ProductoColor;
import com.backend.Backend.tablas.intermediarias.productoColor.repositorio.ProductoColorRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;

import jakarta.transaction.Transactional;

@Service
public class ProductoColorServicioImpl implements ProductoColorServicio{
    private final ProductoColorRepositorio productoColorRepositorio;
    private final ProductoRepositorio productoRepositorio;
    private final ColorRepositorio colorRepositorio;

    public ProductoColorServicioImpl(ProductoColorRepositorio productoColorRepositorio, ProductoRepositorio productoRepositorio, ColorRepositorio colorRepositorio){
        this.productoColorRepositorio=productoColorRepositorio;
        this.productoRepositorio=productoRepositorio;
        this.colorRepositorio=colorRepositorio;
    }

    @Override
    @Transactional
    public List<ProductoColor> guardarProductoColor(List<ProductoColorDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos un color.");
        }

        Long productoId = relaciones.get(0).getProductoId();

        boolean productoInvalida = relaciones.stream()
                .anyMatch(dto -> !productoId.equals(dto.getProductoId()));

        if (productoInvalida) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer al mismo producto."
            );
        }

        productoColorRepositorio.deleteByProductoId(productoId);

        List<ProductoColor> lista = new ArrayList<>();

        for (ProductoColorDto dto : relaciones) {
            Producto producto = productoRepositorio.findById(dto.getProductoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

            Color color = colorRepositorio.findById(dto.getColorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Color no encontrado"));

            ProductoColor po = new ProductoColor();
            po.setProducto(producto);
            po.setColor(color);

            lista.add(po);
        }

        return productoColorRepositorio.saveAll(lista);
    }

    @Override
    public void eliminarPorProducto(Long productoId) {
        productoColorRepositorio.deleteByProductoId(productoId);
    }
}