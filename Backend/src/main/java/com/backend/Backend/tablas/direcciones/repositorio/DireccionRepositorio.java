package com.backend.Backend.tablas.direcciones.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.direcciones.dto.DireccionCompletaDto;
import com.backend.Backend.tablas.direcciones.entidad.Direccion;

public interface DireccionRepositorio extends JpaRepository<Direccion, Long> {
    @Query(value="""
        SELECT d.id, d.nombre, di.id AS distritoId, di.nombre AS distrito, d.direccion FROM direcciones d
        JOIN distritos di ON di.id=d.distrito_id
        WHERE d.usuario_id=:usuarioId
        """, nativeQuery=true)
    List<DireccionCompletaDto> obtenerDireccionCompleta(@Param("usuarioId") Long usuarioid);
}