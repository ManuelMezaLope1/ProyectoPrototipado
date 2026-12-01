package com.backend.Backend.tablas.categorias.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.categorias.entidad.Categoria;

public interface CategoriaRepositorio extends JpaRepository<Categoria, Long>{
    
}
