package com.backend.Backend.tablas.historiales.dto;

import java.math.BigDecimal;

public class PrincipalHistorialDto {
    private Long id;
    private String fecha;
    private Integer cantidadProductos;
    private BigDecimal cantidadUnidades;
    private Double total;
    
    public PrincipalHistorialDto(Long id, String fecha, Integer cantidadProductos, BigDecimal cantidadUnidades,
            Double total) {
        this.id = id;
        this.fecha = fecha;
        this.cantidadProductos = cantidadProductos;
        this.cantidadUnidades = cantidadUnidades;
        this.total = total;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFecha() {
        return fecha;
    }

    public void setFecha(String fecha) {
        this.fecha = fecha;
    }

    public Integer getCantidadProductos() {
        return cantidadProductos;
    }

    public void setCantidadProductos(Integer cantidadProductos) {
        this.cantidadProductos = cantidadProductos;
    }

    public BigDecimal getCantidadUnidades() {
        return cantidadUnidades;
    }

    public void setCantidadUnidades(BigDecimal cantidadUnidades) {
        this.cantidadUnidades = cantidadUnidades;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }
}