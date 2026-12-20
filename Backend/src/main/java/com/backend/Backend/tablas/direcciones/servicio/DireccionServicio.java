package com.backend.Backend.tablas.direcciones.servicio;

import java.util.List;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.direcciones.dto.DireccionCompletaDto;
import com.backend.Backend.tablas.direcciones.dto.DireccionDto;
import com.backend.Backend.tablas.direcciones.dto.DireccionRespuestaDto;
import com.backend.Backend.tablas.direcciones.entidad.Direccion;

public interface DireccionServicio {
    List<DireccionCompletaDto> obtenerTodosLasDirecciones(Long usuarioId);
    Direccion obtenerDireccionPorId(@PathVariable Long id);
    DireccionRespuestaDto actualizarDireccion(Long id, DireccionDto dto);
    DireccionRespuestaDto guardarDireccion(@RequestBody DireccionDto dto);
    void eliminarDireccion(Long id);
}