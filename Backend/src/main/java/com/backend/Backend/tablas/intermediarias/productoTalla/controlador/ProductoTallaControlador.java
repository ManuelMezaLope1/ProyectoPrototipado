package com.backend.Backend.tablas.intermediarias.productoTalla.controlador;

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

import com.backend.Backend.tablas.intermediarias.productoTalla.dto.ProductoTallaDto;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;
import com.backend.Backend.tablas.intermediarias.productoTalla.servicio.ProductoTallaServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class ProductoTallaControlador {
    private final ProductoTallaServicioImpl productoTallaServicio;

    public ProductoTallaControlador(ProductoTallaServicioImpl productoTallaServicio){
        this.productoTallaServicio=productoTallaServicio;
    }

    @PostMapping("/producto-tallas")
    public ResponseEntity<?> guardarProductoTalla(@RequestBody List<ProductoTallaDto> relaciones) {

        List<ProductoTalla> resultado = productoTallaServicio.guardarProductoTalla(relaciones);

        return ResponseEntity.ok(resultado);
    }

    @DeleteMapping("/productos-tallas/{productoId}")
    public ResponseEntity<Map<String, Boolean>> eliminarPorProducto(@PathVariable Long productoId) {
        productoTallaServicio.eliminarPorProducto(productoId);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}