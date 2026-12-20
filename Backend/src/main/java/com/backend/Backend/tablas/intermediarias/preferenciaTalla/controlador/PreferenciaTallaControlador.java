package com.backend.Backend.tablas.intermediarias.preferenciaTalla.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaSoloTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaTallaRespuestaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad.PreferenciaTalla;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.servicio.PreferenciaTallaServicioImpl;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping("/api/v1/public")
public class PreferenciaTallaControlador {
    private final PreferenciaTallaServicioImpl servicio;

    public PreferenciaTallaControlador(PreferenciaTallaServicioImpl servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/preferencia-tallas")
    public List<PreferenciaSoloTallaDto> obtenerPreferenciasTallas(@RequestParam Long usuarioId) {
        return servicio.obtenerPreferenciasTallas(usuarioId);
    }

    @PostMapping("/preferencia-tallas")
    public ResponseEntity<?> guardarPreferenciaTalla(
            @RequestBody List<PreferenciaTallaDto> relaciones) {

        List<PreferenciaTalla> resultado = servicio.guardarPreferenciaTalla(relaciones);

        List<PreferenciaTallaRespuestaDto> respuesta = resultado.stream()
                .map(pt -> new PreferenciaTallaRespuestaDto(
                        pt.getId(),
                        pt.getUsuario().getId(),
                        pt.getTalla().getId()))
                .toList();

        return ResponseEntity.ok(respuesta);
    }
}