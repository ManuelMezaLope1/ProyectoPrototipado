package com.backend.Backend.tablas.websocket.repositorio;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.backend.Backend.tablas.websocket.dto.NotificacionDto;
import com.backend.Backend.tablas.websocket.modelo.Notificacion;

public interface NotificacionRepositorio extends JpaRepository<Notificacion, Long>{
    List<Notificacion> findByProductoId(Long productoId);

    Optional<Notificacion> findByProductoIdAndTipoAndEstado(
            Long productoId,
            String tipo,
            String estado
    );
    
    @Query(value="""
            SELECT id, estado, fecha_creacion AS fecha, mensaje, tipo, titulo FROM notificacion
            WHERE estado='Activa';
            """, nativeQuery=true)
    List<NotificacionDto> obtenerNotficacionesActivas();
}