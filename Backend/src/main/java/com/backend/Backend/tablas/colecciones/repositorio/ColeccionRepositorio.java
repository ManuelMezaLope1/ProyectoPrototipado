package com.backend.Backend.tablas.colecciones.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.colecciones.entidad.Coleccion;

public interface ColeccionRepositorio extends JpaRepository<Coleccion, Long>{
    
}
