package com.backend.Backend.tablas.ventas.dto;

import java.time.LocalDate;

public class VentaDto {
    private Long usuarioId;
    private String direccion;
    private Long metodoPagoId;
    private LocalDate fecha;
    private String estadoVenta;
    
    public VentaDto(Long usuarioId, String direccion, Long metodoPagoId, LocalDate fecha, String estadoVenta) {
        this.usuarioId = usuarioId;
        this.direccion = direccion;
        this.metodoPagoId = metodoPagoId;
        this.fecha = fecha;
        this.estadoVenta = estadoVenta;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public Long getMetodoPagoId() {
        return metodoPagoId;
    }

    public void setMetodoPagoId(Long metodoPagoId) {
        this.metodoPagoId = metodoPagoId;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public String getEstadoVenta() {
        return estadoVenta;
    }

    public void setEstadoVenta(String estadoVenta) {
        this.estadoVenta = estadoVenta;
    }
}