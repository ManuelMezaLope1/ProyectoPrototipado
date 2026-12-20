package com.backend.Backend.tablas.intermediarias.promocionProducto.dto;

public class PromocionProductoDto {
    private Long promocionId;
    private Long productoId;
    
    public PromocionProductoDto(Long promocionId, Long productoId) {
        this.promocionId = promocionId;
        this.productoId = productoId;
    }

    public Long getPromocionId() {
        return promocionId;
    }

    public void setPromocionId(Long promocionId) {
        this.promocionId = promocionId;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }
}