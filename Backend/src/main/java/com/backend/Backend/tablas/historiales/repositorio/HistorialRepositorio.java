package com.backend.Backend.tablas.historiales.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.historiales.entidad.Historial;

public interface HistorialRepositorio extends JpaRepository<Historial, Long>{
    
}