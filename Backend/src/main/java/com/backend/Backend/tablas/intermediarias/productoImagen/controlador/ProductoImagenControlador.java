package com.backend.Backend.tablas.intermediarias.productoImagen.controlador;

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

import com.backend.Backend.tablas.intermediarias.productoImagen.dto.ProductoImagenDto;
import com.backend.Backend.tablas.intermediarias.productoImagen.entidad.ProductoImagen;
import com.backend.Backend.tablas.intermediarias.productoImagen.servicio.ProductoImagenServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class ProductoImagenControlador {
    private final ProductoImagenServicioImpl productoImagenServicio;

    public ProductoImagenControlador(ProductoImagenServicioImpl productoImagenServicio){
        this.productoImagenServicio=productoImagenServicio;
    }

    @PostMapping("/producto-imagenes")
    public ResponseEntity<?> guardarProductoImagen(@RequestBody List<ProductoImagenDto> relaciones) {

        List<ProductoImagen> resultado = productoImagenServicio.guardarProductoImagen(relaciones);

        return ResponseEntity.ok(resultado);
    }

    @DeleteMapping("/productos-imagenes/{productoId}")
    public ResponseEntity<Map<String, Boolean>> eliminarPorProducto(@PathVariable Long productoId) {
        productoImagenServicio.eliminarPorProducto(productoId);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}