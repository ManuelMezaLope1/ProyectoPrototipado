package com.backend.Backend.tablas.promociones.dto;

import java.time.LocalDate;

public class PromocionDto {
    private String nombre;
    private Long tipoPromocionId;
    private Double descuento;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private String estadoPromocion;
    
    public PromocionDto(String nombre, Long tipoPromocionId, Double descuento, LocalDate fechaInicio,
            LocalDate fechaFin, String estadoPromocion) {
        this.nombre = nombre;
        this.tipoPromocionId = tipoPromocionId;
        this.descuento = descuento;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.estadoPromocion = estadoPromocion;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Long getTipoPromocionId() {
        return tipoPromocionId;
    }

    public void setTipoPromocionId(Long tipoPromocionId) {
        this.tipoPromocionId = tipoPromocionId;
    }

    public Double getDescuento() {
        return descuento;
    }

    public void setDescuento(Double descuento) {
        this.descuento = descuento;
    }

    public LocalDate getFechaInicio() {
        return fechaInicio;
    }

    public void setFechaInicio(LocalDate fechaInicio) {
        this.fechaInicio = fechaInicio;
    }

    public LocalDate getFechaFin() {
        return fechaFin;
    }

    public void setFechaFin(LocalDate fechaFin) {
        this.fechaFin = fechaFin;
    }

    public String getEstadoPromocion() {
        return estadoPromocion;
    }

    public void setEstadoPromocion(String estadoPromocion) {
        this.estadoPromocion = estadoPromocion;
    }
}