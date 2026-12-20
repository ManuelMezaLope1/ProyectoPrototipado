package com.backend.Backend.tablas.categorias.servicio;

import java.util.List;

import com.backend.Backend.tablas.categorias.dto.CategoriaDto;
import com.backend.Backend.tablas.categorias.entidad.Categoria;

public interface CategoriaServicio {
    List<CategoriaDto> obtenerTodasLasCategorias();
    Categoria obtenerCategoriaPorId(Long id);

    Categoria guardarCategoria(Categoria categoria);

    Categoria actualizarCategoria(Long id, Categoria detallesCategoria);

    void eliminarCategoria(Long id);
}
