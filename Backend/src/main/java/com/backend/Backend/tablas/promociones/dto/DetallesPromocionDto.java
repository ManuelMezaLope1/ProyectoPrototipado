package com.backend.Backend.tablas.promociones.dto;

import java.time.LocalDate;

public class DetallesPromocionDto {
    private Long id;
    private String nombre;
    private String tipoPromocion;
    private Double descuento;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private String estadoPromocion;
    
    public DetallesPromocionDto(Long id, String nombre, String tipoPromocion, Double descuento, LocalDate fechaInicio,
            LocalDate fechaFin, String estadoPromocion) {
        this.id=id;
        this.nombre = nombre;
        this.tipoPromocion = tipoPromocion;
        this.descuento = descuento;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.estadoPromocion = estadoPromocion;
    }

    public Long getID() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getTipoPromocion() {
        return tipoPromocion;
    }

    public void setTipoPromocion(String tipoPromocion) {
        this.tipoPromocion = tipoPromocion;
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