package com.backend.Backend.tablas.colores.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.colores.dto.ColorDto;
import com.backend.Backend.tablas.colores.entidad.Color;
import com.backend.Backend.tablas.colores.repositorio.ColorRepositorio;

@Service
public class ColorServicioImpl implements ColorServicio{
    private final ColorRepositorio colorRepositorio;

    public ColorServicioImpl(ColorRepositorio colorRepositorio){
        this.colorRepositorio=colorRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<ColorDto> obtenerTodosLosColores(){
        return colorRepositorio.obtenerColores();
    }

    @Override
    public Color obtenerColorPorId(@PathVariable Long id) {
        return colorRepositorio.findById(id).orElseThrow(() ->new ResourceNotFoundException("No existe el color con el id: " + id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Color guardarColor(@RequestBody Color color) {
        return colorRepositorio.save(color);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public Color actualizarColor(Long id, Color detallesColor) {
        Color colorExistente = colorRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la categoria con el id: " + id));

        colorExistente.setNombre(detallesColor.getNombre());
        colorExistente.setHex(detallesColor.getHex());

        return colorRepositorio.save(colorExistente);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarColor(Long id) {
        Color color = colorRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe el color con el id: " + id));

        colorRepositorio.delete(color);
    }
}