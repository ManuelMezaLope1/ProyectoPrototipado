package com.backend.Backend.tablas.intermediarias.productoImagen.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.imagenes.entidad.Imagen;
import com.backend.Backend.tablas.imagenes.repositorio.ImagenRepositorio;
import com.backend.Backend.tablas.intermediarias.productoImagen.dto.ProductoImagenDto;
import com.backend.Backend.tablas.intermediarias.productoImagen.entidad.ProductoImagen;
import com.backend.Backend.tablas.intermediarias.productoImagen.repositorio.ProductoImagenRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;

import jakarta.transaction.Transactional;

@Service
public class ProductoImagenServicioImpl implements ProductoImagenServicio {
    private final ProductoImagenRepositorio productoImagenRepositorio;
    private final ProductoRepositorio productoRepositorio;
    private final ImagenRepositorio imagenRepositorio;

    public ProductoImagenServicioImpl(ProductoImagenRepositorio productoImagenRepositorio,
            ProductoRepositorio productoRepositorio, ImagenRepositorio imagenRepositorio) {
        this.productoImagenRepositorio = productoImagenRepositorio;
        this.productoRepositorio = productoRepositorio;
        this.imagenRepositorio = imagenRepositorio;
    }

    @Override
    @Transactional
    public List<ProductoImagen> guardarProductoImagen(List<ProductoImagenDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos una imagen.");
        }

        Long productoId = relaciones.get(0).getProductoId();

        boolean productoInvalida = relaciones.stream()
                .anyMatch(dto -> !productoId.equals(dto.getProductoId()));

        if (productoInvalida) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer al mismo producto.");
        }

        productoImagenRepositorio.deleteByProductoId(productoId);

        List<ProductoImagen> lista = new ArrayList<>();

        for (ProductoImagenDto dto : relaciones) {
            Producto producto = productoRepositorio.findById(dto.getProductoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

            Imagen imagen = imagenRepositorio.findById(dto.getImagenId())
                    .orElseThrow(() -> new ResourceNotFoundException("Imagen no encontrada"));

            ProductoImagen pi = new ProductoImagen();
            pi.setProducto(producto);
            pi.setImagen(imagen);

            lista.add(pi);
        }

        return productoImagenRepositorio.saveAll(lista);
    }

    @Override
    public void eliminarPorProducto(Long productoId) {
        productoImagenRepositorio.deleteByProductoId(productoId);
    }
}