package com.backend.Backend.tablas.usuarios.controlador;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.usuarios.dto.PasswordDto;
import com.backend.Backend.tablas.usuarios.dto.UsuarioDto;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;
import com.backend.Backend.tablas.usuarios.servicio.AuthServicio;

@RestController
@RequestMapping("/api/v1")
public class UsuarioControlador {
    private final UsuarioRepositorio usuarioRepositorio;
    private final AuthServicio servicio;

    public UsuarioControlador(UsuarioRepositorio usuarioRepositorio, AuthServicio servicio) {
        this.usuarioRepositorio = usuarioRepositorio;
        this.servicio = servicio;
    }

    @GetMapping("/private/micuenta")
    public ResponseEntity<UsuarioDto> obtenerPerfil(Authentication auth) {
        String username = auth.getName();

        UsuarioDto usuario = usuarioRepositorio.obtenerPerfilPorUsername(username);

        return ResponseEntity.ok(usuario);
    }

    @PutMapping("/private/micuenta/{id}")
    public ResponseEntity<Usuario> actualizarUsuario(@PathVariable Long id, @RequestBody Usuario detallesUsuario) {
        Usuario usuarioActualizado = servicio.actualizarUsuario(id, detallesUsuario);

        return ResponseEntity.ok(usuarioActualizado);
    }

    @PutMapping("/private/cambiar-password")
    public ResponseEntity<?> cambiarPassword(@AuthenticationPrincipal UserDetails userDetails,
            @RequestBody PasswordDto dto) {
        try {
            servicio.cambiarPassword(userDetails.getUsername(), dto);

            return ResponseEntity.ok(Map.of("message", "Contraseña actualizada correctamente"));

        } catch (RuntimeException e) {

            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}