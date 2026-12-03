package com.backend.Backend.tablas.direcciones.dto;

public class DireccionRespuestaDto {
    private Long id;
    private String nombre;
    private String direccion;
    private Long distritoId;
    private String distrito;
    
    public DireccionRespuestaDto(Long id, String nombre, String direccion, Long distritoId, String distrito) {
        this.id = id;
        this.nombre = nombre;
        this.direccion = direccion;
        this.distritoId = distritoId;
        this.distrito = distrito;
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

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public Long getDistritoId() {
        return distritoId;
    }

    public void setDistritoId(Long distritoId) {
        this.distritoId = distritoId;
    }

    public String getDistrito() {
        return distrito;
    }

    public void setDistrito(String distrito) {
        this.distrito = distrito;
    }
}