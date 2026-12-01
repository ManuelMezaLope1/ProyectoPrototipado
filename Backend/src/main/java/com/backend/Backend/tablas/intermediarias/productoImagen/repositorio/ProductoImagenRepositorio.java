package com.backend.Backend.tablas.intermediarias.productoImagen.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.productoImagen.dto.ProductoImagenDto;
import com.backend.Backend.tablas.intermediarias.productoImagen.entidad.ProductoImagen;

import jakarta.transaction.Transactional;

public interface ProductoImagenRepositorio extends JpaRepository<ProductoImagen, Long>{
    boolean existsByProductoIdAndImagenId(Long productoId, Long imagenId);
    List<ProductoImagenDto> findByProductoId(Long id);
    List<ProductoImagenDto> findByImagenId(Long id);

    @Modifying
    @Transactional
    void deleteByProductoId(Long productoId);
}