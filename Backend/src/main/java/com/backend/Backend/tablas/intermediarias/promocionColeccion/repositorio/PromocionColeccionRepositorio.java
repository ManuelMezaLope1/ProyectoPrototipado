package com.backend.Backend.tablas.intermediarias.promocionColeccion.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.backend.Backend.tablas.intermediarias.promocionColeccion.dto.PromocionColeccionDto;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad.PromocionColeccion;

import jakarta.transaction.Transactional;

public interface PromocionColeccionRepositorio extends JpaRepository<PromocionColeccion, Long> {
    boolean existsByPromocionIdAndColeccionId(Long promocionId, Long coleccionId);
    List<PromocionColeccionDto> findByPromocionId(Long id);
    List<PromocionColeccionDto> findByColeccionId(Long id);
    @Modifying
    @Transactional
    void deleteByPromocionId(Long promocionId);
}