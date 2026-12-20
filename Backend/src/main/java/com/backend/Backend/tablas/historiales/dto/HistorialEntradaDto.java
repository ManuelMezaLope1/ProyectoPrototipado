package com.backend.Backend.tablas.historiales.dto;

public class HistorialEntradaDto {
    private Long historialId;
    private Long productoId;
    private Integer cantidad;
    private Double total;
    
    public HistorialEntradaDto(Long historialId, Long productoId, Integer cantidad, Double total) {
        this.historialId = historialId;
        this.productoId = productoId;
        this.cantidad = cantidad;
        this.total = total;
    }

    public Long getHistorialId() {
        return historialId;
    }

    public void setHistorialId(Long historialId) {
        this.historialId = historialId;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }
}