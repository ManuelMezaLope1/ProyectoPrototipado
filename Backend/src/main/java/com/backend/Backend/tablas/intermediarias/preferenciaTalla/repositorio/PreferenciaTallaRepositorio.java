package com.backend.Backend.tablas.intermediarias.preferenciaTalla.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaSoloTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad.PreferenciaTalla;

import jakarta.transaction.Transactional;

public interface PreferenciaTallaRepositorio extends JpaRepository<PreferenciaTalla, Long> {
    boolean existsByUsuarioIdAndTallaId(Long usuarioId, Long tallaId);
    List<PreferenciaTallaDto> findByUsuarioId(Long id);
    List<PreferenciaTallaDto> findByTallaId(Long id);

    @Modifying
    @Transactional
    void deleteByUsuarioId(Long productoId);

    @Query(value="""
        SELECT talla_id AS tallaId FROM preferencia_talla
        WHERE usuario_id=:usuarioId
        """, nativeQuery=true)
    List<PreferenciaSoloTallaDto> obtenerPreferenciasTallas(@Param("usuarioId") Long usuarioId);
}