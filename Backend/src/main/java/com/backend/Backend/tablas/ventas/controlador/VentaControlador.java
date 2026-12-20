package com.backend.Backend.tablas.ventas.controlador;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.ventas.dto.PedidoDto;
import com.backend.Backend.tablas.ventas.dto.VentaDto;
import com.backend.Backend.tablas.ventas.entidad.Venta;
import com.backend.Backend.tablas.ventas.servicio.VentaServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class VentaControlador {
    private final VentaServicioImpl servicio;

    public VentaControlador(VentaServicioImpl servicio) {
        this.servicio = servicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/pedidos")
    public List<PedidoDto> obtenerPedido(@RequestParam Long usuarioId) {
        return servicio.obtenerPedido(usuarioId);
    }

    /*
     * =============================================================================
     * =====================================================================
     * = MÉTODO POST =
     * =============================================================================
     * =====================================================================
     */

    @PostMapping("/ventas")
    public ResponseEntity<Map<String, Object>> guardarVenta(@RequestBody VentaDto venta) {

        Venta ventaRegistrada = servicio.guardarVenta(venta);

        Map<String, Object> respuesta = new HashMap<>();
        respuesta.put("id", ventaRegistrada.getId());
        respuesta.put("mensaje", "Venta registrada correctamente");

        return ResponseEntity.ok(respuesta);
    }
}