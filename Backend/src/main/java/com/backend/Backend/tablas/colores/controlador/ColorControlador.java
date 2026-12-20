package com.backend.Backend.tablas.colores.controlador;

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

import com.backend.Backend.tablas.colores.dto.ColorDto;
import com.backend.Backend.tablas.colores.entidad.Color;
import com.backend.Backend.tablas.colores.servicio.ColorServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class ColorControlador {
    private final ColorServicioImpl colorServicio;

    public ColorControlador(ColorServicioImpl colorServicio){
        this.colorServicio=colorServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/colores")
    public List<ColorDto> listarTodosLosColores() {
        return colorServicio.obtenerTodosLosColores();
    }

    @GetMapping("/colores/{id}")
    public ResponseEntity<Color> obtenerColorPorId(@PathVariable Long id) {
        return ResponseEntity.ok(colorServicio.obtenerColorPorId(id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/colores")
    public Color guardarColor(@RequestBody Color color) {
        return colorServicio.guardarColor(color);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/colores/{id}")
    public ResponseEntity<Color> actualizarColor(@PathVariable Long id,@RequestBody Color detallesColor) {
        Color colorActualizada =colorServicio.actualizarColor(id, detallesColor);
        
        return ResponseEntity.ok(colorActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/colores/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarColor(@PathVariable Long id) {
        colorServicio.eliminarColor(id);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}