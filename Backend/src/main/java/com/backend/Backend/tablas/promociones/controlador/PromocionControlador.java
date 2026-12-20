package com.backend.Backend.tablas.promociones.controlador;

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
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.promociones.dto.DetallesPromocionDto;
import com.backend.Backend.tablas.promociones.dto.EstadoDto;
import com.backend.Backend.tablas.promociones.dto.PromocionDto;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.backend.Backend.tablas.promociones.servicio.PromocionServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class PromocionControlador {
    private final PromocionServicioImpl promocionServicio;

    public PromocionControlador(PromocionServicioImpl promocionServicio){
        this.promocionServicio=promocionServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/promociones")
    public List<DetallesPromocionDto> listarTodasLasPromocion() {
        return promocionServicio.obtenerTodasLasPromociones();
    }

    @GetMapping("/promociones/{id}")
    public ResponseEntity<Promocion> obtenerPromocionPorId(@PathVariable Long id) {
        return ResponseEntity.ok(promocionServicio.obtenerPromocionPorId(id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/promociones")
    public Promocion guardarPromocion(@RequestBody PromocionDto promocion) {
        return promocionServicio.guardarPromocion(promocion);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/promociones/{id}")
    public ResponseEntity<Promocion> actualizarPromocion(@PathVariable Long id,@RequestBody PromocionDto detallesPromocion) {
        Promocion promocionActualizada =promocionServicio.actualizarPromocion(id, detallesPromocion);
        
        return ResponseEntity.ok(promocionActualizada);
    }

    @PutMapping("/promociones-estado/{id}")
    public ResponseEntity<Promocion> actualizarEstadoPromocion(@PathVariable Long id,@RequestBody EstadoDto detallesPromocion) {
        Promocion promocionActualizada =promocionServicio.actualizarEstadoPromocion(id, detallesPromocion);
        
        return ResponseEntity.ok(promocionActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/promociones/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarPromocion(@PathVariable Long id) {
        promocionServicio.eliminarPromocion(id);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}