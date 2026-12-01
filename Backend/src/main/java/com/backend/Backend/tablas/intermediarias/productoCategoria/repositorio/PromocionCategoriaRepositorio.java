package com.backend.Backend.tablas.intermediarias.productoCategoria.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.productoCategoria.dto.PromocionCategoriaDto;
import com.backend.Backend.tablas.intermediarias.productoCategoria.entidad.PromocionCategoria;

import jakarta.transaction.Transactional;

public interface PromocionCategoriaRepositorio extends JpaRepository<PromocionCategoria, Long> {
    boolean existsByPromocionIdAndCategoriaId(Long promocionId, Long categoriaId);
    List<PromocionCategoriaDto> findByPromocionId(Long id);
    List<PromocionCategoriaDto> findByCategoriaId(Long id);
    @Modifying
    @Transactional
    void deleteByPromocionId(Long promocionId);   
}