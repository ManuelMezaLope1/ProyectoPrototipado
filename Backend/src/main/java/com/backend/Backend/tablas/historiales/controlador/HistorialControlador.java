package com.backend.Backend.tablas.historiales.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.historiales.dto.DetallesHistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.DetallesHistorialSalidaDto;
import com.backend.Backend.tablas.historiales.dto.DetallesProductosDto;
import com.backend.Backend.tablas.historiales.dto.HistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.HistorialSalidaDto;
import com.backend.Backend.tablas.historiales.dto.PrincipalHistorialDto;
import com.backend.Backend.tablas.historiales.dto.ProductoCategoriaDto;
import com.backend.Backend.tablas.historiales.entidad.Historial;
import com.backend.Backend.tablas.historiales.entidad.HistorialEntrada;
import com.backend.Backend.tablas.historiales.entidad.HistorialSalida;
import com.backend.Backend.tablas.historiales.servicio.HistorialServicioImpl;

@RestController
@RequestMapping("/api/v1")
public class HistorialControlador {
    private final HistorialServicioImpl historialServicio;

    public HistorialControlador(HistorialServicioImpl historialServicio){
        this.historialServicio=historialServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/public/producto-categoria")
    public List<ProductoCategoriaDto> obtenerProductoPorCategoria(@RequestParam Long categoriaId) {
        return historialServicio.obtenerProductoPorCategoria(categoriaId);
    }

    @GetMapping("/public/detalles-producto")
    public List<DetallesProductosDto> obtenerDetallesProducto(@RequestParam Long productoId) {
        return historialServicio.obtenerDetallesProducto(productoId);
    }

    @GetMapping("/public/historial")
    public List<Historial> obtenerHistorialCompleto() {
        return historialServicio.obtenerHistorial();
    }

    @GetMapping("/public/historial-entrada-detalles")
    public List<DetallesHistorialEntradaDto> obtenerDetallesHistorialEntrada(@RequestParam Long historialId) {
        return historialServicio.obtenerDetallesHistorialEntrada(historialId);
    }

    @GetMapping("/public/principal-historial-entrada")
    public List<PrincipalHistorialDto> obtenerPrincipalHistorialEntrada() {
        return historialServicio.obtenerPrincipalHistorialEntrada();
    }

    @GetMapping("/public/historial-salida-detalles")
    public List<DetallesHistorialSalidaDto> obtenerDetallesHistorialSalida(@RequestParam Long historialId) {
        return historialServicio.obtenerDetallesHistorialSalida(historialId);
    }
    
    @GetMapping("/public/principal-historial-salida")
    public List<PrincipalHistorialDto> obtenerPrincipalHistorialSalida() {
        return historialServicio.obtenerPrincipalHistorialSalida();
    }
    

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/public/historial")
    public Historial guardarHistorial(@RequestBody Historial historial) {
        return historialServicio.guardarHistorial(historial);
    }

    @PostMapping("/public/historial-entrada-lote")
    public ResponseEntity<?> guardarEntradaLote(@RequestBody List<HistorialEntradaDto> relaciones) {

        List<HistorialEntrada> respuesta = historialServicio.guardarEntradaLote(relaciones);

        return ResponseEntity.ok(respuesta);
    }

    @PostMapping("/public/historial-salida-lote")
    public ResponseEntity<?> guardarSalidaLote(@RequestBody List<HistorialSalidaDto> relaciones) {

        List<HistorialSalida> respuesta = historialServicio.guardarSalidaLote(relaciones);

        return ResponseEntity.ok(respuesta);
    }
}