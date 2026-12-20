package com.backend.Backend.tablas.intermediarias.preferenciaTalla.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaSoloTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto.PreferenciaTallaDto;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad.PreferenciaTalla;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.repositorio.PreferenciaTallaRepositorio;
import com.backend.Backend.tablas.tallas.entidad.Talla;
import com.backend.Backend.tablas.tallas.repositorio.TallaRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

import jakarta.transaction.Transactional;

@Service
public class PreferenciaTallaServicioImpl implements PreferenciaTallaServicio{
    private final PreferenciaTallaRepositorio preferenciaTallaRepositorio;
    private final UsuarioRepositorio usuarioRepositorio;
    private final TallaRepositorio tallaRepositorio;

    public PreferenciaTallaServicioImpl(PreferenciaTallaRepositorio preferenciaTallaRepositorio, UsuarioRepositorio usuarioRepositorio, TallaRepositorio tallaRepositorio){
        this.preferenciaTallaRepositorio=preferenciaTallaRepositorio;
        this.usuarioRepositorio=usuarioRepositorio;
        this.tallaRepositorio=tallaRepositorio;
    }

    @Override 
    public List<PreferenciaSoloTallaDto> obtenerPreferenciasTallas(Long usuarioId){
        return preferenciaTallaRepositorio.obtenerPreferenciasTallas(usuarioId);
    }

    @Override
    @Transactional
    public List<PreferenciaTalla> guardarPreferenciaTalla(List<PreferenciaTallaDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos una talla.");
        }

        Long usuarioId = relaciones.get(0).getUsuarioId();

        boolean usuarioInvalido = relaciones.stream()
                .anyMatch(dto -> !usuarioId.equals(dto.getUsuarioId()));

        if (usuarioInvalido) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer al mismo usuario."
            );
        }

        preferenciaTallaRepositorio.deleteByUsuarioId(usuarioId);

        List<PreferenciaTalla> lista = new ArrayList<>();

        for (PreferenciaTallaDto dto : relaciones) {
            Usuario usuario= usuarioRepositorio.findById(dto.getUsuarioId())
                    .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

            Talla talla = tallaRepositorio.findById(dto.getTallaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Talla no encontrado"));

            PreferenciaTalla pt = new PreferenciaTalla();
            pt.setUsuario(usuario);
            pt.setTalla(talla);

            lista.add(pt);
        }

        return preferenciaTallaRepositorio.saveAll(lista);
    }
}