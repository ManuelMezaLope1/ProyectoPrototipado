package com.backend.Backend.tablas.categorias.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.categorias.dto.CategoriaDto;
import com.backend.Backend.tablas.categorias.entidad.Categoria;
import com.backend.Backend.tablas.categorias.repositorio.CategoriaRepositorio;

@Service
public class CategoriaServicioImpl implements CategoriaServicio{
    private final CategoriaRepositorio categoriaRepositorio;

    public CategoriaServicioImpl(CategoriaRepositorio categoriaRepositorio){
        this.categoriaRepositorio=categoriaRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<CategoriaDto> obtenerTodasLasCategorias(){
        return categoriaRepositorio.obtenerTodasLasCategorias();
    }

    @Override
    public Categoria obtenerCategoriaPorId(@PathVariable Long id) {
        return categoriaRepositorio.findById(id).orElseThrow(() ->new ResourceNotFoundException("No existe la categoria con el id: " + id));
    }

    

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Categoria guardarCategoria(@RequestBody Categoria categoria) {
        return categoriaRepositorio.save(categoria);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public Categoria actualizarCategoria(Long id, Categoria detallesCategoria) {
        Categoria categoriaExistente = categoriaRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la categoria con el id: " + id));

        categoriaExistente.setNombre(detallesCategoria.getNombre());
        categoriaExistente.setDescripcion(detallesCategoria.getDescripcion());

        return categoriaRepositorio.save(categoriaExistente);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarCategoria(Long id) {
        Categoria categoria = categoriaRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la categoria con el id: " + id));

        categoriaRepositorio.delete(categoria);
    }
}