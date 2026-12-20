package com.backend.Backend.tablas.websocket.controlador;

import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.websocket.dto.NotificacionDto;
import com.backend.Backend.tablas.websocket.servicio.NotificacionServicioImpl;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("api/v1/public")
public class NotificacionControlador {
    private final NotificacionServicioImpl notificacionServicio;

    public NotificacionControlador(NotificacionServicioImpl notificacionServicio){
        this.notificacionServicio=notificacionServicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */
   @GetMapping("/notificaciones-activas")
    public List<NotificacionDto> listarTodasLasNotificacionesActivas() {
        return notificacionServicio.obtenerTodasLasNotificacionesActivas();
    }
}
