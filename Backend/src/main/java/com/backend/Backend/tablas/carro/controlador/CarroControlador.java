package com.backend.Backend.tablas.carro.controlador;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.carro.dto.CarroCompletoDto;
import com.backend.Backend.tablas.carro.dto.CarroDto;
import com.backend.Backend.tablas.carro.dto.CarroRespuestaDto;
import com.backend.Backend.tablas.carro.entidad.Carro;
import com.backend.Backend.tablas.carro.servicio.CarroServicioImpl;

@RestController
@RequestMapping("/api/v1/public")
public class CarroControlador {
    private final CarroServicioImpl servicio;

    public CarroControlador(CarroServicioImpl servicio){
        this.servicio=servicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/carro")
    public List<CarroCompletoDto> listarTodosLosCarros(@RequestParam Long usuarioId) {
        return servicio.obtenerTodosLosCarro(usuarioId);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/carro")
    public CarroRespuestaDto guardarProducto(@RequestBody CarroDto fav) {
        return servicio.guardarCarro(fav);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/carro/{productoId}")
    public ResponseEntity<Map<String, Boolean>> eliminarPorProducto(@PathVariable Long productoId) {
        servicio.eliminarCarroPorProducto(productoId);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }   
}