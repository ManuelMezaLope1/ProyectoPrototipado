package com.backend.Backend.tablas.websocket.servicio;

import java.util.List;

import com.backend.Backend.tablas.websocket.dto.NotificacionDto;

public interface NotificacionServicio {
    List<NotificacionDto> obtenerTodasLasNotificacionesActivas();
}