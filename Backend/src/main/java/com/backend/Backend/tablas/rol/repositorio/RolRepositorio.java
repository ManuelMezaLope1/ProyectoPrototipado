package com.backend.Backend.tablas.rol.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.rol.modelo.Rol;

public interface RolRepositorio extends JpaRepository<Rol, Long>{
    Rol findByNombre(String nombre);
}
