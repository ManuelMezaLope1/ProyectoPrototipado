package com.backend.Backend.tablas.intermediarias.productoImagen.dto;

public class ProductoImagenDto {
    private Long productoId;
    private Long imagenId;
    
    public ProductoImagenDto(Long productoId, Long imagenId) {
        this.productoId = productoId;
        this.imagenId = imagenId;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public Long getImagenId() {
        return imagenId;
    }

    public void setImagenId(Long imagenId) {
        this.imagenId = imagenId;
    }
}