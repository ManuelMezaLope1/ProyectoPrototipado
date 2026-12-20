package com.backend.Backend.tablas.metodoPago.servicio;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.tablas.metodoPago.entidad.MetodoPago;
import com.backend.Backend.tablas.metodoPago.repositorio.MetodoPagoRepositorio;

@Service
public class MetodoPagoServicioImpl implements MetodoPagoServicio {
    private final MetodoPagoRepositorio repositorio;

    public MetodoPagoServicioImpl(MetodoPagoRepositorio repositorio) {
        this.repositorio= repositorio;
    }

    @Override
    public List<MetodoPago> obtenerTodosLosMetodosPago(){
        return repositorio.findAll();
    }
}