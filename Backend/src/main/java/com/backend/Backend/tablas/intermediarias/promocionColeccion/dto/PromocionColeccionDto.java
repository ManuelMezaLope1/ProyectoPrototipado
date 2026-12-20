package com.backend.Backend.tablas.intermediarias.promocionColeccion.dto;

public class PromocionColeccionDto {
    private Long promocionId;
    private Long coleccionId;
    
    public PromocionColeccionDto(Long promocionId, Long coleccionId) {
        this.promocionId = promocionId;
        this.coleccionId = coleccionId;
    }

    public Long getPromocionId() {
        return promocionId;
    }

    public void setPromocionId(Long promocionId) {
        this.promocionId = promocionId;
    }

    public Long getColeccionId() {
        return coleccionId;
    }

    public void setColeccionId(Long coleccionId) {
        this.coleccionId = coleccionId;
    }
}