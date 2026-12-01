package com.backend.Backend.tablas.websocket.dto;

public class NotificacionDto {
    private Long id;
    private String estado;
    private String fecha;
    private String mensaje;
    private String tipo;
    private String titulo;
    
    public NotificacionDto(Long id, String estado, String fecha, String mensaje, String tipo, String titulo) {
        this.id = id;
        this.estado = estado;
        this.fecha = fecha;
        this.mensaje = mensaje;
        this.tipo = tipo;
        this.titulo = titulo;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getFecha() {
        return fecha;
    }

    public void setFecha(String fecha) {
        this.fecha = fecha;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }
}
