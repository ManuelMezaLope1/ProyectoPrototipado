package com.backend.Backend.tablas.tipoPromociones.controlador;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.tipoPromociones.entidad.TipoPromocion;
import com.backend.Backend.tablas.tipoPromociones.servicio.TipoPromocionServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class TipoPromocionControlador {
    private final TipoPromocionServicioImpl servicio;

    public TipoPromocionControlador(TipoPromocionServicioImpl servicio) {
        this.servicio= servicio;
    }

    @GetMapping("/tipo-promociones")
    public List<TipoPromocion> obtenerTodosLosTiposPromociones(){
        return servicio.obtenerTodosLosTiposPromociones();
    }
}