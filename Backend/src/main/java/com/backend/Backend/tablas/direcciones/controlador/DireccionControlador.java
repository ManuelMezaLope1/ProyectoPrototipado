package com.backend.Backend.tablas.direcciones.controlador;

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

import com.backend.Backend.tablas.direcciones.dto.DireccionCompletaDto;
import com.backend.Backend.tablas.direcciones.dto.DireccionDto;
import com.backend.Backend.tablas.direcciones.dto.DireccionRespuestaDto;
import com.backend.Backend.tablas.direcciones.entidad.Direccion;
import com.backend.Backend.tablas.direcciones.servicio.DireccionServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class DireccionControlador {
    private final DireccionServicioImpl servicio;

    public DireccionControlador(DireccionServicioImpl servicio){
        this.servicio=servicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/direcciones")
    public List<DireccionCompletaDto> listarTodosLasDirecciones(@RequestParam Long usuarioId) {
        return servicio.obtenerTodosLasDirecciones(usuarioId);
    }

    @GetMapping("/direcciones/{id}")
    public ResponseEntity<Direccion> obtenerDireccionPorId(@PathVariable Long id) {
        return ResponseEntity.ok(servicio.obtenerDireccionPorId(id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/direcciones")
    public DireccionRespuestaDto guardarDireccion(@RequestBody DireccionDto direccion) {
        return servicio.guardarDireccion(direccion);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/direcciones/{id}")
    public ResponseEntity<DireccionRespuestaDto> actualizarDireccion(@PathVariable Long id,@RequestBody DireccionDto detallesDireccion) {
        DireccionRespuestaDto direccionActualizada =servicio.actualizarDireccion(id, detallesDireccion);
        
        return ResponseEntity.ok(direccionActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/direcciones/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarDireccion(@PathVariable Long id) {
        servicio.eliminarDireccion(id);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}