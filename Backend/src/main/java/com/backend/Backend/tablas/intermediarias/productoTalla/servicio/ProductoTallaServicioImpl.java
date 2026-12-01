package com.backend.Backend.tablas.intermediarias.productoTalla.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.intermediarias.productoTalla.dto.ProductoTallaDto;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;
import com.backend.Backend.tablas.intermediarias.productoTalla.repositorio.ProductoTallaRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;
import com.backend.Backend.tablas.tallas.entidad.Talla;
import com.backend.Backend.tablas.tallas.repositorio.TallaRepositorio;

import jakarta.transaction.Transactional;

@Service
public class ProductoTallaServicioImpl implements ProductoTallaServicio{
    private final ProductoTallaRepositorio productoTallaRepositorio;
    private final ProductoRepositorio productoRepositorio;
    private final TallaRepositorio tallaRepositorio;

    public ProductoTallaServicioImpl(ProductoTallaRepositorio productoTallaRepositorio, ProductoRepositorio productoRepositorio, TallaRepositorio tallaRepositorio){
        this.productoTallaRepositorio=productoTallaRepositorio;
        this.productoRepositorio=productoRepositorio;
        this.tallaRepositorio=tallaRepositorio;
    }

    @Override
    @Transactional
    public List<ProductoTalla> guardarProductoTalla(List<ProductoTallaDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos una talla.");
        }

        Long productoId = relaciones.get(0).getProductoId();

        boolean productoInvalida = relaciones.stream()
                .anyMatch(dto -> !productoId.equals(dto.getProductoId()));

        if (productoInvalida) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer al mismo producto."
            );
        }

        productoTallaRepositorio.deleteByProductoId(productoId);

        List<ProductoTalla> lista = new ArrayList<>();

        for (ProductoTallaDto dto : relaciones) {
            Producto producto = productoRepositorio.findById(dto.getProductoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

            Talla talla = tallaRepositorio.findById(dto.getTallaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Talla no encontrado"));

            ProductoTalla pt = new ProductoTalla();
            pt.setProducto(producto);
            pt.setTalla(talla);

            lista.add(pt);
        }

        return productoTallaRepositorio.saveAll(lista);
    }

    @Override
    public void eliminarPorProducto(Long productoId) {
        productoTallaRepositorio.deleteByProductoId(productoId);
    }
}