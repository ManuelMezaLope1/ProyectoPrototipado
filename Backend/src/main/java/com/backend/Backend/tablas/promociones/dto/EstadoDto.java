package com.backend.Backend.tablas.promociones.dto;

public class EstadoDto {
    private String estadoPromocion;

    public EstadoDto(String estadoPromocion) {
        this.estadoPromocion = estadoPromocion;
    }

    public String getEstadoPromocion() {
        return estadoPromocion;
    }

    public void setEstadoPromocion(String estadoPromocion) {
        this.estadoPromocion = estadoPromocion;
    }
}
