package com.backend.Backend.tablas.intermediarias.preferenciaTalla.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaSoloTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad.PreferenciaTalla;

public interface PreferenciaTallaServicio {
    List<PreferenciaSoloTallaDto> obtenerPreferenciasTallas(Long usuarioId);
    List<PreferenciaTalla> guardarPreferenciaTalla(List<PreferenciaTallaDto> relaciones);
}