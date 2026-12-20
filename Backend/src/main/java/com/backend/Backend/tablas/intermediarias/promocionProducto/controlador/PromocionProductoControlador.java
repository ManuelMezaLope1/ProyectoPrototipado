package com.backend.Backend.tablas.intermediarias.promocionProducto.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.intermediarias.promocionProducto.dto.PromocionProductoDto;
import com.backend.Backend.tablas.intermediarias.promocionProducto.entidad.PromocionProducto;
import com.backend.Backend.tablas.intermediarias.promocionProducto.servicio.PromocionProductoServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class PromocionProductoControlador {
    private final PromocionProductoServicioImpl promocionProductoServicio;

    public PromocionProductoControlador(PromocionProductoServicioImpl promocionProductoServicio){
        this.promocionProductoServicio=promocionProductoServicio;
    }

    @PostMapping("/promocion-productos")
    public ResponseEntity<?> guardarPromocionProducto(@RequestBody List<PromocionProductoDto> relaciones) {

        List<PromocionProducto> resultado = promocionProductoServicio.guardarPromocionProducto(relaciones);

        return ResponseEntity.ok(resultado);
    }
}