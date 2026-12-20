package com.backend.Backend.tablas.intermediarias.preferenciaColor.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaColorRespuestaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaSoloColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad.PreferenciaColor;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.servicio.PreferenciaColorServicioImpl;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/api/v1/public")
public class PreferenciaColorControlador {
    private final PreferenciaColorServicioImpl servicio;

    public PreferenciaColorControlador(PreferenciaColorServicioImpl servicio) {
        this.servicio = servicio;
    }

    @GetMapping("/preferencia-colores")
    public List<PreferenciaSoloColorDto> obtenerPreferenciasColor(@RequestParam Long usuarioId) {
        return servicio.obtenerPreferenciasColor(usuarioId);
    }
    

    @PostMapping("/preferencia-colores")
    public ResponseEntity<?> guardarPreferenciaColor(@RequestBody List<PreferenciaColorDto> relaciones) {

        List<PreferenciaColor> resultado = servicio.guardarPreferenciaColor(relaciones);

        List<PreferenciaColorRespuestaDto> respuesta = resultado.stream()
            .map(pc -> new PreferenciaColorRespuestaDto(
                pc.getId(),
                pc.getUsuario().getId(),
                pc.getColor().getId()))
            .toList();

        return ResponseEntity.ok(respuesta);
    }
}