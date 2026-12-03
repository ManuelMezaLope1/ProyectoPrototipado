package com.backend.Backend.tablas.imagenes.dto;

import java.time.LocalDateTime;

public class ImagenRespuestaDto {
    private Long id;
    private String nombre;
    private String url;
    private String tipo;
    
    LocalDateTime fechaRegistro;
    public ImagenRespuestaDto(Long id, String nombre, String url, String tipo, LocalDateTime fechaRegistro) {
        this.id = id;
        this.nombre = nombre;
        this.url = url;
        this.tipo = tipo;
        this.fechaRegistro = fechaRegistro;
    }
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getNombre() {
        return nombre;
    }
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }
    public String getUrl() {
        return url;
    }
    public void setUrl(String url) {
        this.url = url;
    }
    public String getTipo() {
        return tipo;
    }
    public void setTipo(String tipo) {
        this.tipo = tipo;
    }
    public LocalDateTime getFechaRegistro() {
        return fechaRegistro;
    }
    public void setFechaRegistro(LocalDateTime fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }
}