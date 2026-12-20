package com.backend.Backend.tablas.colecciones.controlador;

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

import com.backend.Backend.tablas.colecciones.dto.ColeccionDto;
import com.backend.Backend.tablas.colecciones.dto.ColeccionRespuestaDto;
import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.colecciones.servicio.ColeccionServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class ColeccionControlador {
    private final ColeccionServicioImpl coleccionServicio;

    public ColeccionControlador(ColeccionServicioImpl coleccionServicio){
        this.coleccionServicio=coleccionServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/colecciones")
    public List<ColeccionRespuestaDto> listarTodasLasColecciones() {
        return coleccionServicio.listarTodasLasColecciones();
    }

    @GetMapping("/colecciones/{id}")
    public ResponseEntity<Coleccion> obtenerColeccionPorId(@PathVariable Long id) {
        return ResponseEntity.ok(coleccionServicio.obtenerColeccionPorId(id));
    }
    
    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/colecciones")
    public Coleccion guardarColeccion(@RequestBody ColeccionDto coleccion) {
        return coleccionServicio.guardarColeccion(coleccion);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/colecciones/{id}")
    public ResponseEntity<Coleccion> actualizarColeccion(@PathVariable Long id, @RequestBody ColeccionDto detallescoleccion) {
        Coleccion coleccionActualizada = coleccionServicio.actualizarColeccion(id, detallescoleccion);

        return ResponseEntity.ok(coleccionActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/colecciones/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarColeccion(@PathVariable Long id) {
        coleccionServicio.eliminarColeccion(id);

        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", Boolean.TRUE);

        return ResponseEntity.ok(respuesta);
    }
}