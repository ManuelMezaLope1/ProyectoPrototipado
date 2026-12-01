package com.backend.Backend.tablas.historiales.dto;

public class DetallesProductosDto {
    private Long productoId;
    private String nombre;
    private String imagenes;
    private Double precioCompra;
    
    public DetallesProductosDto(Long productoId, String nombre, String imagenes,Double precioCompra) {
        this.productoId = productoId;
        this.nombre = nombre;
        this.imagenes = imagenes;
        this.precioCompra = precioCompra;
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

    public String getImagenes() {
        return imagenes;
    }

    public void setImagenes(String imagenes) {
        this.imagenes = imagenes;
    }

    public Double getPrecioCompra() {
        return precioCompra;
    }

    public void setPrecioCompra(Double precioCompra) {
        this.precioCompra = precioCompra;
    }   
}