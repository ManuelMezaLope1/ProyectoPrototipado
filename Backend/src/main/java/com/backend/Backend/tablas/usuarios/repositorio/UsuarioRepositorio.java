package com.backend.Backend.tablas.usuarios.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.usuarios.dto.UsuarioDto;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;


public interface UsuarioRepositorio extends JpaRepository<Usuario, Long>{
    Usuario findByUsername(String username);

    @Query(value="""
        SELECT u.id, u.nombre, u.apellido, u.celular, u.username, r.nombre AS rol, u.password FROM usuarios u
        JOIN usuario_rol ur ON ur.usuario_id=u.id
        JOIN rol r ON r.id=ur.rol_id
        WHERE u.username=:username
        """, nativeQuery=true)
    UsuarioDto obtenerPerfilPorUsername(@Param("username") String username);
}
