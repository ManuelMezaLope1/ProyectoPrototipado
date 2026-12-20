package com.backend.Backend.tablas.colores.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.backend.Backend.tablas.colores.dto.ColorDto;
import com.backend.Backend.tablas.colores.entidad.Color;

public interface ColorRepositorio extends JpaRepository<Color, Long>{
    @Query(value="""
        SELECT id, nombre, hex FROM colores
        """, nativeQuery=true)
    List<ColorDto> obtenerColores();
}