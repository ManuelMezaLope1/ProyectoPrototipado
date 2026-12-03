package com.backend.Backend.tablas.distritos.servicio;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.tablas.distritos.entidad.Distrito;
import com.backend.Backend.tablas.distritos.repositorio.DistritoRepositorio;

@Service
public class DistritoServicioImpl implements DistritoServicio{
    private final DistritoRepositorio repositorio;

    public DistritoServicioImpl(DistritoRepositorio repositorio) {
        this.repositorio= repositorio;
    }

    @Override
    public List<Distrito> obtenerTodosLosDistritos(){
        return repositorio.findAll();
    }
}