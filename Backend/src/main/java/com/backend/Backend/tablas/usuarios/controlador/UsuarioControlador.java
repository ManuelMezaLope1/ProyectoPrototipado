package com.backend.Backend.tablas.usuarios.controlador;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.usuarios.dto.UsuarioDto;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

@RestController
@RequestMapping("/api/v1")
public class UsuarioControlador {
     private final UsuarioRepositorio usuarioRepositorio;

    public UsuarioControlador(UsuarioRepositorio usuarioRepositorio){
        this.usuarioRepositorio=usuarioRepositorio;
    }

    @GetMapping("/private/micuenta")
    public ResponseEntity<UsuarioDto> obtenerPerfil(Authentication auth) {
        String username=auth.getName();

        UsuarioDto usuario=usuarioRepositorio.obtenerPerfilPorUsername(username);

        return ResponseEntity.ok(usuario);
    }
}
