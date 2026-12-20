package com.backend.Backend.tablas.tallas.controlador;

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

import com.backend.Backend.tablas.tallas.dto.TallaDto;
import com.backend.Backend.tablas.tallas.entidad.Talla;
import com.backend.Backend.tablas.tallas.servicio.TallaServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class TallaControlador {
    private final TallaServicioImpl tallaServicio;

    public TallaControlador(TallaServicioImpl tallaServicio){
        this.tallaServicio=tallaServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/tallas")
    public List<TallaDto> listarTodasLasTallas() {
        return tallaServicio.obtenerTodasLasTallas();
    }

    @GetMapping("/tallas-tipo")
    public List<TallaDto> listarTodasLasTallasPorTipo(@RequestParam String tipoTalla) {
        return tallaServicio.obtenerTodasLasTallasPorTipo(tipoTalla);
    }

    @GetMapping("/tallas/{id}")
    public ResponseEntity<Talla> obtenerTallaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(tallaServicio.obtenerTallaPorId(id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/tallas")
    public Talla guardarTalla(@RequestBody Talla talla) {
        return tallaServicio.guardarTalla(talla);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @PutMapping("/tallas/{id}")
    public ResponseEntity<Talla> actualizarTalla(@PathVariable Long id,@RequestBody Talla detallesTalla) {
        Talla tallaActualizada =tallaServicio.actualizarTalla(id, detallesTalla);
        
        return ResponseEntity.ok(tallaActualizada);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/tallas/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarTalla(@PathVariable Long id) {
        tallaServicio.eliminarTalla(id);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}