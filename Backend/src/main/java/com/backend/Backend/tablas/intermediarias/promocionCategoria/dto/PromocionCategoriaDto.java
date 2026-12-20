package com.backend.Backend.tablas.intermediarias.promocionCategoria.dto;

public class PromocionCategoriaDto {
    private Long promocionId;
    private Long categoriaId;
    
    public PromocionCategoriaDto(Long promocionId, Long categoriaId) {
        this.promocionId = promocionId;
        this.categoriaId = categoriaId;
    }

    public Long getPromocionId() {
        return promocionId;
    }

    public void setPromocionId(Long promocionId) {
        this.promocionId = promocionId;
    }

    public Long getCategoriaId() {
        return categoriaId;
    }

    public void setCategoriaId(Long categoriaId) {
        this.categoriaId = categoriaId;
    }
}