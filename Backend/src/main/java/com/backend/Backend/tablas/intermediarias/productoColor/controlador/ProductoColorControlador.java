package com.backend.Backend.tablas.intermediarias.productoColor.controlador;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.intermediarias.productoColor.dto.ProductoColorDto;
import com.backend.Backend.tablas.intermediarias.productoColor.entidad.ProductoColor;
import com.backend.Backend.tablas.intermediarias.productoColor.servicio.ProductoColorServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class ProductoColorControlador {
    private final ProductoColorServicioImpl productoColorServicio;

    public ProductoColorControlador(ProductoColorServicioImpl productoColorServicio){
        this.productoColorServicio=productoColorServicio;
    }

    @PostMapping("/producto-colores")
    public ResponseEntity<?> guardarProductoColor(@RequestBody List<ProductoColorDto> relaciones) {

        List<ProductoColor> resultado = productoColorServicio.guardarProductoColor(relaciones);

        return ResponseEntity.ok(resultado);
    }

    @DeleteMapping("/productos-colores/{productoId}")
    public ResponseEntity<Map<String, Boolean>> eliminarPorProducto(@PathVariable Long productoId) {
        productoColorServicio.eliminarPorProducto(productoId);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}