package com.backend.Backend.tablas.intermediarias.promocionColeccion.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.intermediarias.promocionColeccion.dto.PromocionColeccionDto;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad.PromocionColeccion;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.servicio.PromocionColeccionServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class PromocionColeccionControlador {
    private final PromocionColeccionServicioImpl promocionColeccionServicio;

    public PromocionColeccionControlador(PromocionColeccionServicioImpl promocionColeccionServicio){
        this.promocionColeccionServicio=promocionColeccionServicio;
    }

    @PostMapping("/promocion-colecciones")
    public ResponseEntity<?> guardarPromocionColeccion(@RequestBody List<PromocionColeccionDto> relaciones) {

        List<PromocionColeccion> resultado = promocionColeccionServicio.guardarPromocionColeccion(relaciones);

        return ResponseEntity.ok(resultado);
    }
}