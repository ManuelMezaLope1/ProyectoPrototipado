package com.backend.Backend.tablas.productos.dto;

public class CantidadDto {
    private Integer cantidad;

    public CantidadDto(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }
}