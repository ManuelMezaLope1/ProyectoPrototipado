package com.backend.Backend.tablas.websocket.servicio;

import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.tablas.websocket.dto.NotificacionDto;
import com.backend.Backend.tablas.websocket.repositorio.NotificacionRepositorio;

@Service
public class NotificacionServicioImpl implements NotificacionServicio{
    private final NotificacionRepositorio notificacionRepositorio;

    public NotificacionServicioImpl(NotificacionRepositorio notificacionRepositorio){
        this.notificacionRepositorio=notificacionRepositorio;
    }

    /*
     * =============================================================================
     * =====================================================================
     * = MÉTODO GET =
     * =============================================================================
     * =====================================================================
     */
    @Override
    public List<NotificacionDto> obtenerTodasLasNotificacionesActivas(){
        return notificacionRepositorio.obtenerNotficacionesActivas();
    }
}