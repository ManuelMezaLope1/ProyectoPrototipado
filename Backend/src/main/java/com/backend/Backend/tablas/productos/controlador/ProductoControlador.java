package com.backend.Backend.tablas.productos.controlador;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.productos.dto.CantidadDto;
import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;
import com.backend.Backend.tablas.productos.dto.ProductoDto;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.servicio.ProductoServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class ProductoControlador {
    private final ProductoServicioImpl productoServicio;

    public ProductoControlador(ProductoServicioImpl productoServicio){
        this.productoServicio=productoServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/productos")
    public List<ProductoCompletoDto> listarTodosLosProductos() {
        return productoServicio.obtenerTodosLosProductos();
    }

    @GetMapping("/productos/{id}")
    public ResponseEntity<Producto> obtenerProductoPorId(@PathVariable Long id) {
        return ResponseEntity.ok(productoServicio.obtenerProductoPorId(id));
    }

    @GetMapping("/productos-completo/{id}")
    public ResponseEntity<ProductoCompletoDto> obtenerProductoCompletoPorId(@PathVariable Long id) {
        return ResponseEntity.ok(productoServicio.obtenerProductoCompletoPorId(id));
    }

    @GetMapping("/catalogo")
    public ResponseEntity<List<ProductoCompletoDto>> obtenerProductoPorId(@RequestParam List<String> categorias, @RequestParam List<String> tallas, @RequestParam List<String> colores, @RequestParam Double precioVentaInicial, @RequestParam Double precioVentaFinal) {
        return ResponseEntity.ok(productoServicio.obtenerProductosFiltrados(categorias, tallas, colores, precioVentaInicial, precioVentaFinal));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/productos")
    public Producto guardarProducto(@RequestBody ProductoDto producto) {
        return productoServicio.guardarProducto(producto);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/productos/{id}")
    public ResponseEntity<Producto> actualizarProducto(@PathVariable Long id,@RequestBody ProductoDto detallesProducto) {
        Producto productoActualizada =productoServicio.actualizarProducto(id, detallesProducto);
        
        return ResponseEntity.ok(productoActualizada);
    }

    @PutMapping("/productos-cantidad/{id}")
    public ResponseEntity<Producto> actualizarCantidadProducto(@PathVariable Long id,@RequestBody CantidadDto detallesProducto) {
        Producto productoActualizada =productoServicio.actualizarCantidadProducto(id, detallesProducto);
        
        return ResponseEntity.ok(productoActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/productos/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarProducto(@PathVariable Long id) {
        productoServicio.eliminarProducto(id);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}