package com.backend.Backend.tablas.colecciones.dto;

import com.backend.Backend.tablas.imagenes.dto.ImagenRespuestaDto;

public class ColeccionRespuestaDto {
    private Long id;
    private String titulo;
    private String descripcion;
    private String principal;
    private ImagenRespuestaDto imagen;
    
    public ColeccionRespuestaDto(Long id, String titulo, String descripcion, String principal,
            ImagenRespuestaDto imagen) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.principal = principal;
        this.imagen = imagen;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public String getPrincipal() {
        return principal;
    }

    public void setPrincipal(String principal) {
        this.principal = principal;
    }

    public ImagenRespuestaDto getImagen() {
        return imagen;
    }

    public void setImagen(ImagenRespuestaDto imagen) {
        this.imagen = imagen;
    }
}