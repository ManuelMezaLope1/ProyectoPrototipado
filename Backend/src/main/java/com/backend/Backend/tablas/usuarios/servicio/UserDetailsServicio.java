package com.backend.Backend.tablas.usuarios.servicio;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.backend.Backend.tablas.rol.modelo.Rol;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

@Service
public class UserDetailsServicio implements UserDetailsService {
    private final UsuarioRepositorio usuarioRepositorio;

    public UserDetailsServicio(UsuarioRepositorio usuarioRepositorio){
        this.usuarioRepositorio=usuarioRepositorio;
    }

    @Transactional(readOnly=true)
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        Usuario usuario = usuarioRepositorio.findByUsername(username);

        if (usuario == null) {
            throw new UsernameNotFoundException("Usuario o password inválidos");
        }

        return new User(
                usuario.getUsername(),
                usuario.getPassword(),
                mapearAutoridadesRoles(usuario.getRoles())
            );
    }

    private Collection<? extends SimpleGrantedAuthority> mapearAutoridadesRoles(List<Rol> roles) {
        return roles.stream()
                .map(rol -> new SimpleGrantedAuthority(rol.getNombre()))
                .toList();
    }
}
