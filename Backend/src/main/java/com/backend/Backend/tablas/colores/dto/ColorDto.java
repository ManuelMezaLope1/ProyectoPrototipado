package com.backend.Backend.tablas.colores.dto;

public class ColorDto {
    private Long id;
    private String nombre;
    private String hex;
    
    public ColorDto(Long id, String nombre, String hex) {
        this.id = id;
        this.nombre = nombre;
        this.hex = hex;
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

    public String getHex() {
        return hex;
    }

    public void setHex(String hex) {
        this.hex = hex;
    }
}