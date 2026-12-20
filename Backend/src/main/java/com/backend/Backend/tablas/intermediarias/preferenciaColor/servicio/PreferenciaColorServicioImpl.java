package com.backend.Backend.tablas.intermediarias.preferenciaColor.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.colores.entidad.Color;
import com.backend.Backend.tablas.colores.repositorio.ColorRepositorio;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.dto.PreferenciaSoloColorDto;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad.PreferenciaColor;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.repositorio.PreferenciaColorRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

import jakarta.transaction.Transactional;

@Service
public class PreferenciaColorServicioImpl implements PreferenciaColorServicio {
    private final PreferenciaColorRepositorio preferenciaColorRepositorio;
    private final UsuarioRepositorio usuarioRepositorio;
    private final ColorRepositorio colorRepositorio;

    public PreferenciaColorServicioImpl(PreferenciaColorRepositorio preferenciaColorRepositorio, UsuarioRepositorio usuarioRepositorio, ColorRepositorio colorRepositorio){
        this.preferenciaColorRepositorio=preferenciaColorRepositorio;
        this.usuarioRepositorio=usuarioRepositorio;
        this.colorRepositorio=colorRepositorio;
    }

    @Override
    public List<PreferenciaSoloColorDto> obtenerPreferenciasColor(Long usuarioId){
        return preferenciaColorRepositorio.obtenerPreferenciasColores(usuarioId);
    }

    @Override
    @Transactional
    public List<PreferenciaColor> guardarPreferenciaColor(List<PreferenciaColorDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos un color.");
        }

        Long usuarioId = relaciones.get(0).getUsuarioId();

        boolean usuarioInvalido= relaciones.stream()
                .anyMatch(dto -> !usuarioId.equals(dto.getUsuarioId()));

        if (usuarioInvalido) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer al mismo usuario."
            );
        }

        preferenciaColorRepositorio.deleteByUsuarioId(usuarioId);

        List<PreferenciaColor> lista = new ArrayList<>();

        for (PreferenciaColorDto dto : relaciones) {
            Usuario usuario = usuarioRepositorio.findById(dto.getUsuarioId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

            Color color = colorRepositorio.findById(dto.getColorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Color no encontrado"));

            PreferenciaColor po = new PreferenciaColor();
            po.setUsuario(usuario);
            po.setColor(color);

            lista.add(po);
        }

        return preferenciaColorRepositorio.saveAll(lista);
    }
}