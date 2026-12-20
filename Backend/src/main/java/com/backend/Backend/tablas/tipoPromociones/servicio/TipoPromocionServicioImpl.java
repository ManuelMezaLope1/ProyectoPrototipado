package com.backend.Backend.tablas.tipoPromociones.servicio;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.tablas.tipoPromociones.entidad.TipoPromocion;
import com.backend.Backend.tablas.tipoPromociones.repositorio.TipoPromocionRepositorio;

@Service
public class TipoPromocionServicioImpl implements TipoPromocionServicio{
    private final TipoPromocionRepositorio repositorio;

    public TipoPromocionServicioImpl(TipoPromocionRepositorio repositorio) {
        this.repositorio= repositorio;
    }

    @Override
    public List<TipoPromocion> obtenerTodosLosTiposPromociones(){
        return repositorio.findAll();
    }
}