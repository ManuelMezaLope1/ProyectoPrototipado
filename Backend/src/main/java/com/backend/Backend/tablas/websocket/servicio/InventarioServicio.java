package com.backend.Backend.tablas.websocket.servicio;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.websocket.modelo.Notificacion;
import com.backend.Backend.tablas.websocket.repositorio.NotificacionRepositorio;

@Service
public class InventarioServicio {
    private final SimpMessagingTemplate messagingTemplate;
    private final NotificacionRepositorio notificacionRepositorio;

    public InventarioServicio(SimpMessagingTemplate messagingTemplate, NotificacionRepositorio notificacionRepositorio) {
        this.messagingTemplate = messagingTemplate;
        this.notificacionRepositorio=notificacionRepositorio;
    }

    public void verificarStock(Producto producto) {
        if (producto.getCantidad() <= 0) {
            activarNotificacion(producto, "Sin Stock", "Sin stock", "Ya no hay más productos de " + producto.getNombre());

            resolverNotificacion(producto, "Stock Bajo");
        } else if (producto.getCantidad() <= 5) {
            activarNotificacion(producto, "Stock Bajo", "Stock bajo", "El producto " + producto.getNombre() + " tiene stock bajo");

            resolverNotificacion(producto,"Sin Stock");
        } else {
            resolverNotificacion(producto,"Stock Bajo");
            resolverNotificacion(producto,"Sin Stock");
        }
    }

    private void activarNotificacion(Producto producto, String tipo, String titulo, String mensaje) {

        Optional<Notificacion> existente = notificacionRepositorio.findByProductoIdAndTipoAndEstado(producto.getId(),tipo,"Activa");

        if (existente.isPresent()) {
            return;
        }

        Notificacion notificacion = new Notificacion();

        notificacion.setTipo(tipo);
        notificacion.setTitulo(titulo);
        notificacion.setEstado("Activa");
        notificacion.setProducto(producto);

        notificacion.setFecha_creacion(LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")));

        notificacion.setMensaje(mensaje);

        guardarYEnviar(notificacion);
    }

    private void resolverNotificacion(Producto producto, String tipo) {

        Optional<Notificacion> existente =notificacionRepositorio.findByProductoIdAndTipoAndEstado(producto.getId(), tipo, "Activa");

        if (existente.isEmpty()) {
            return;
        }

        Notificacion notificacion = existente.get();

        notificacion.setEstado("Resuelta");

        notificacionRepositorio.save(notificacion);
    }

    private void guardarYEnviar(Notificacion notificacion) {
        Notificacion guardada = notificacionRepositorio.save(notificacion);
        messagingTemplate.convertAndSend(
                "/topic/notificaciones",
                guardada
        );
    }
}