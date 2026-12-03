package com.backend.Backend.tablas.intermediarias.productoColor.dto;

public class ProductoColorDto {
    private Long productoId;
    private Long colorId;
    
    public ProductoColorDto(Long productoId, Long colorId) {
        this.productoId = productoId;
        this.colorId = colorId;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public Long getColorId() {
        return colorId;
    }

    public void setColorId(Long colorId) {
        this.colorId = colorId;
    }
}