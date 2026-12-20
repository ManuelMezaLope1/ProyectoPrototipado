package com.backend.Backend.tablas.categorias.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.backend.Backend.tablas.categorias.dto.CategoriaDto;
import com.backend.Backend.tablas.categorias.entidad.Categoria;

public interface CategoriaRepositorio extends JpaRepository<Categoria, Long>{
    @Query(value="""
        SELECT nombre, descripcion FROM categorias
        """, nativeQuery=true)
    List<CategoriaDto> obtenerTodasLasCategorias();
}