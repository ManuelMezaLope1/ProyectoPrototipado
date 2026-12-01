package com.backend.Backend.tablas.imagenes.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;
import com.backend.Backend.tablas.imagenes.entidad.Imagen;

public interface ImagenRepositorio extends JpaRepository<Imagen, Long>{
    
}
