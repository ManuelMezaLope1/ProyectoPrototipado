package com.backend.Backend.tablas.colecciones.dto;

public class ColeccionDto {
    private String titulo;
    private String descripcion;
    private Long imagenId;
    private String principal;

    public String getTitulo() {
        return titulo;
    }
    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }
    public String getDescripcion() {
        return descripcion;
    }
    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
    public Long getImagenId() {
        return imagenId;
    }
    public void setImagenId(Long imagenId) {
        this.imagenId = imagenId;
    }
    public String getPrincipal() {
        return principal;
    }
    public void setPrincipal(String principal) {
        this.principal = principal;
    }

    
}