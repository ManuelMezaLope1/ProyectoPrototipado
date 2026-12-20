package com.backend.Backend.tablas.distritos.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.distritos.entidad.Distrito;

public interface DistritoRepositorio extends JpaRepository<Distrito, Long> {
    
}