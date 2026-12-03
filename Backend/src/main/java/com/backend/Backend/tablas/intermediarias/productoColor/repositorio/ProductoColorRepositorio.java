package com.backend.Backend.tablas.intermediarias.productoColor.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.productoColor.dto.ProductoColorDto;
import com.backend.Backend.tablas.intermediarias.productoColor.entidad.ProductoColor;

import jakarta.transaction.Transactional;

public interface ProductoColorRepositorio extends JpaRepository<ProductoColor, Long> {
    boolean existsByProductoIdAndColorId(Long productoId, Long colorId);
    List<ProductoColorDto> findByProductoId(Long id);
    List<ProductoColorDto> findByColorId(Long id);

    @Modifying
    @Transactional
    void deleteByProductoId(Long productoId);
}