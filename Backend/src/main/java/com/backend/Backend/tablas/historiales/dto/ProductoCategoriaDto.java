package com.backend.Backend.tablas.historiales.dto;

public class ProductoCategoriaDto {
    private Long productoId;
    private String nombre;
    private Long categoriaId;
    private String categoria;
    
    public ProductoCategoriaDto(Long productoId, String nombre, Long categoriaId, String categoria) {
        this.productoId = productoId;
        this.nombre = nombre;
        this.categoriaId = categoriaId;
        this.categoria = categoria;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Long getCategoriaId() {
        return categoriaId;
    }

    public void setCategoriaId(Long categoriaId) {
        this.categoriaId = categoriaId;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }
}