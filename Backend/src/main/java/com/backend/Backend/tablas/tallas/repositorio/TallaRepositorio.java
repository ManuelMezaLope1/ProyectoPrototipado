package com.backend.Backend.tablas.tallas.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.tallas.dto.TallaDto;
import com.backend.Backend.tablas.tallas.entidad.Talla;

public interface TallaRepositorio extends JpaRepository<Talla, Long>{
    @Query(value="""
            SELECT id, talla, tipo_talla FROM tallas 
            WHERE tipo_talla=:tipoTalla
            ORDER BY talla ASC;
            """, nativeQuery = true)
    List<TallaDto> obtenerTallasPorTipo(@Param("tipoTalla") String tipoTalla);

    @Query(value="""
            SELECT id, talla, tipo_talla FROM tallas 
            ORDER BY tipo_talla ASC;
            """, nativeQuery = true)
    List<TallaDto> obtenerTallas();
}
