package com.backend.Backend.tablas.tallas.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.tallas.dto.TallaDto;
import com.backend.Backend.tablas.tallas.entidad.Talla;
import com.backend.Backend.tablas.tallas.repositorio.TallaRepositorio;

@Service 
public class TallaServicioImpl implements TallaServicio{
    private final TallaRepositorio tallaRepositorio;

    public TallaServicioImpl(TallaRepositorio tallaRepositorio){
        this.tallaRepositorio=tallaRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<TallaDto> obtenerTodasLasTallas(){
        return tallaRepositorio.obtenerTallas();
    }

    @Override
    public List<TallaDto> obtenerTodasLasTallasPorTipo(String tipoTalla){
        return tallaRepositorio.obtenerTallasPorTipo(tipoTalla);
    }

    @Override
    public Talla obtenerTallaPorId(@PathVariable Long id) {
        return tallaRepositorio.findById(id).orElseThrow(() ->new ResourceNotFoundException("No existe la talla con el id: " + id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Talla guardarTalla(@RequestBody Talla talla) {
        return tallaRepositorio.save(talla);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public Talla actualizarTalla(Long id, Talla detallesTalla) {
        Talla tallaExistente = tallaRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la talla con el id: " + id));

        tallaExistente.setTalla(detallesTalla.getTalla());
        tallaExistente.setTipo_talla(detallesTalla.getTipo_talla());

        return tallaRepositorio.save(tallaExistente);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarTalla(Long id) {
        Talla talla = tallaRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la talla con el id: " + id));

        tallaRepositorio.delete(talla);
    }   
}