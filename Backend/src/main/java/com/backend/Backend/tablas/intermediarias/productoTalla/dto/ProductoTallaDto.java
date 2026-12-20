package com.backend.Backend.tablas.intermediarias.productoTalla.dto;

public class ProductoTallaDto {
    private Long productoId;
    private Long tallaId;
    
    public ProductoTallaDto(Long productoId, Long tallaId) {
        this.productoId = productoId;
        this.tallaId = tallaId;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public Long getTallaId() {
        return tallaId;
    }

    public void setTallaId(Long tallaId) {
        this.tallaId = tallaId;
    }
}