package com.backend.Backend.tablas.colores.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.colores.entidad.Color;

public interface ColorRepositorio extends JpaRepository<Color, Long>{
    
}
