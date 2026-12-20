package com.backend.Backend.tablas.intermediarias.promocionCategoria.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.intermediarias.promocionCategoria.dto.PromocionCategoriaDto;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.entidad.PromocionCategoria;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.servicio.PromocionCategoriaServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class PromocionCategoriaControlador {
    private final PromocionCategoriaServicioImpl promocionCategoriaServicio;

    public PromocionCategoriaControlador(PromocionCategoriaServicioImpl promocionCategoriaServicio){
        this.promocionCategoriaServicio=promocionCategoriaServicio;
    }

    @PostMapping("/promocion-categorias")
    public ResponseEntity<?> guardarPromocionCategoria(@RequestBody List<PromocionCategoriaDto> relaciones) {

        List<PromocionCategoria> resultado = promocionCategoriaServicio.guardarPromocionCategoria(relaciones);

        return ResponseEntity.ok(resultado);
    }
}