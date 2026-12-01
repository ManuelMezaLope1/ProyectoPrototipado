package com.backend.Backend.tablas.intermediarias.promocionProducto.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.promocionProducto.dto.PromocionProductoDto;
import com.backend.Backend.tablas.intermediarias.promocionProducto.entidad.PromocionProducto;

import jakarta.transaction.Transactional;

public interface PromocionProductoRepositorio extends JpaRepository<PromocionProducto, Long> {
    boolean existsByPromocionIdAndProductoId(Long promocionId, Long productoId);
    List<PromocionProductoDto> findByPromocionId(Long id);
    List<PromocionProductoDto> findByProductoId(Long id);
    @Modifying
    @Transactional
    void deleteByPromocionId(Long productoId);
}