package com.backend.Backend.tablas.historiales.dto;

public class HistorialSalidaDto {
    private Long historialId;
    private Long productoId;
    private Integer cantidad;
    private Double total;
    private Long ventaId;
    
    public HistorialSalidaDto(Long historialId, Long productoId, Integer cantidad, Double total, Long ventaId) {
        this.historialId = historialId;
        this.productoId = productoId;
        this.cantidad = cantidad;
        this.total = total;
        this.ventaId = ventaId;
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

    public Long getVentaId() {
        return ventaId;
    }

    public void setVentaId(Long ventaId) {
        this.ventaId = ventaId;
    }
}