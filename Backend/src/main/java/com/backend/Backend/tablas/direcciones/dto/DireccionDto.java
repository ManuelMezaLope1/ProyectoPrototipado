package com.backend.Backend.tablas.direcciones.dto;

public class DireccionDto {
    private String nombre;
    private Long distritoId;
    private String direccion;
    private Long usuarioId;
    
    public DireccionDto(String nombre, Long distritoId, String direccion, Long usuarioId) {
        this.nombre = nombre;
        this.distritoId = distritoId;
        this.direccion = direccion;
        this.usuarioId = usuarioId;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Long getDistritoId() {
        return distritoId;
    }

    public void setDistritoId(Long distritoId) {
        this.distritoId = distritoId;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }
}