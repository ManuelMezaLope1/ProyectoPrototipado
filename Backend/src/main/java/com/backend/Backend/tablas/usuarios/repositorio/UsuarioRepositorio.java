package com.backend.Backend.tablas.usuarios.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.usuarios.modelo.Usuario;


public interface UsuarioRepositorio extends JpaRepository<Usuario, Long>{
    Usuario findByUsername(String username);
}
