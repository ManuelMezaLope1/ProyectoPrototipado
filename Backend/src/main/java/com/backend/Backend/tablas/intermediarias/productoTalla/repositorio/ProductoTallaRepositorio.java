package com.backend.Backend.tablas.intermediarias.productoTalla.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.productoTalla.dto.ProductoTallaDto;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;

import jakarta.transaction.Transactional;

public interface ProductoTallaRepositorio extends JpaRepository<ProductoTalla, Long> {
    boolean existsByProductoIdAndTallaId(Long productoId, Long tallaId);
    List<ProductoTallaDto> findByProductoId(Long id);
    List<ProductoTallaDto> findByTallaId(Long id);

    @Modifying
    @Transactional
    void deleteByProductoId(Long productoId);
}
