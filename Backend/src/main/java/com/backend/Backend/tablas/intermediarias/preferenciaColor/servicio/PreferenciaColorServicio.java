package com.backend.Backend.tablas.intermediarias.preferenciaColor.servicio;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaSoloColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad.PreferenciaColor;

public interface PreferenciaColorServicio {
    List<PreferenciaSoloColorDto> obtenerPreferenciasColor(Long usuarioId);
    List<PreferenciaColor> guardarPreferenciaColor(List<PreferenciaColorDto> relaciones);
}