package com.backend.Backend.tablas.usuarios.servicio;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.backend.Backend.tablas.rol.modelo.Rol;
import com.backend.Backend.tablas.rol.repositorio.RolRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

@Service
public class AuthServicio {
    private final UsuarioRepositorio usuarioRepositorio;
    private final RolRepositorio rolRepositorio;
    private final PasswordEncoder passwordEncoder;

    public AuthServicio(UsuarioRepositorio usuarioRepositorio, RolRepositorio rolRepositorio, PasswordEncoder passwordEncoder){
        this.usuarioRepositorio=usuarioRepositorio;
        this.rolRepositorio=rolRepositorio;
        this.passwordEncoder=passwordEncoder;
    }

    public Usuario registrarUsuario(Usuario usuario){
        usuario.setPassword(passwordEncoder.encode(usuario.getPassword()));

        Rol rolUsuario=rolRepositorio.findByNombre("ROLE_USER");

        usuario.setRoles(List.of(rolUsuario));

        return usuarioRepositorio.save(usuario);
    }
}
