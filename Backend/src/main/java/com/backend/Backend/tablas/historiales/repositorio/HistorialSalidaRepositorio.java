package com.backend.Backend.tablas.historiales.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.historiales.entidad.HistorialSalida;

public interface HistorialSalidaRepositorio extends JpaRepository<HistorialSalida, Long> {
    
}