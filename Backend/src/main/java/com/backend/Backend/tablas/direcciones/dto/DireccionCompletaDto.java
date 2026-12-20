package com.backend.Backend.tablas.direcciones.dto;

public class DireccionCompletaDto {
    private Long id;
    private String nombre;
    private Long distritoId;
    private String distrito;
    private String direccion;
    
    public DireccionCompletaDto(Long id, String nombre, Long distritoId, String distrito, String direccion) {
        this.id = id;
        this.nombre = nombre;
        this.distritoId=distritoId;
        this.distrito = distrito;
        this.direccion = direccion;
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

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }
}