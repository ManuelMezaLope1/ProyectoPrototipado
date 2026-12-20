package com.backend.Backend.tablas.intermediarias.preferenciaColor.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaSoloColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad.PreferenciaColor;

import jakarta.transaction.Transactional;

public interface PreferenciaColorRepositorio extends JpaRepository<PreferenciaColor, Long> {
    boolean existsByUsuarioIdAndColorId(Long usuarioId, Long colorId);
    List<PreferenciaColorDto> findByUsuarioId(Long id);
    List<PreferenciaColorDto> findByColorId(Long id);

    @Modifying
    @Transactional 
    void deleteByUsuarioId(Long usuarioId);

    @Query(value="""
        SELECT color_id AS colorId FROM preferencia_color
        WHERE usuario_id=:usuarioId
        """, nativeQuery=true)
    List<PreferenciaSoloColorDto> obtenerPreferenciasColores(@Param("usuarioId") Long usuarioId);
}