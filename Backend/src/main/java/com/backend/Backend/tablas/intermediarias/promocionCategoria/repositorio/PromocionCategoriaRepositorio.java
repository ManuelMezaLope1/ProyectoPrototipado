package com.backend.Backend.tablas.intermediarias.promocionCategoria.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.promocionCategoria.dto.PromocionCategoriaDto;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.entidad.PromocionCategoria;

import jakarta.transaction.Transactional;

public interface PromocionCategoriaRepositorio extends JpaRepository<PromocionCategoria, Long> {
    boolean existsByPromocionIdAndCategoriaId(Long promocionId, Long categoriaId);
    List<PromocionCategoriaDto> findByPromocionId(Long id);
    List<PromocionCategoriaDto> findByCategoriaId(Long id);
    @Modifying
    @Transactional
    void deleteByPromocionId(Long promocionId);   
}