package com.backend.Backend.tablas.metodoPago.controlador;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.metodoPago.entidad.MetodoPago;
import com.backend.Backend.tablas.metodoPago.servicio.MetodoPagoServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class MetodoPagoControlador {
    private final MetodoPagoServicioImpl servicio;

    public MetodoPagoControlador(MetodoPagoServicioImpl servicio) {
        this.servicio= servicio;
    }

    @GetMapping("/metodo-pago")
    public List<MetodoPago> obtenerTodosLosMetodosPago(){
        return servicio.obtenerTodosLosMetodosPago();
    }      
}