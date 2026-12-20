package com.backend.Backend.tablas.distritos.controlador;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.distritos.entidad.Distrito;
import com.backend.Backend.tablas.distritos.servicio.DistritoServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class DistritoControlador {
    private final DistritoServicioImpl servicio;

    public DistritoControlador(DistritoServicioImpl servicio) {
        this.servicio= servicio;
    }

    @GetMapping("/distritos")
    public List<Distrito> obtenerTodosLosDistritos(){
        return servicio.obtenerTodosLosDistritos();
    }   
}