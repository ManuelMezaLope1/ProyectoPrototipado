package com.backend.Backend.tablas.ventas.dto;

import java.time.LocalDate;

public class PedidoDto {
    private Long id;
    private String direccion;
    private LocalDate fecha;
    private String metodoPago;
    private String estadoVenta;
    private Long usuarioId;
    private Integer cantidadProductos;
    private Double total;
    private Long productoId;
    private String imagenesIds;
    private String imagenes;
    
    public PedidoDto(Long id, String direccion, LocalDate fecha, String metodoPago, String estadoVenta, Long usuarioId,
            Integer cantidadProductos, Double total, Long productoId, String imagenesIds, String imagenes) {
        this.id = id;
        this.direccion = direccion;
        this.fecha = fecha;
        this.metodoPago = metodoPago;
        this.estadoVenta = estadoVenta;
        this.usuarioId = usuarioId;
        this.cantidadProductos = cantidadProductos;
        this.total = total;
        this.productoId = productoId;
        this.imagenesIds = imagenesIds;
        this.imagenes = imagenes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public String getMetodoPago() {
        return metodoPago;
    }

    public void setMetodoPago(String metodoPago) {
        this.metodoPago = metodoPago;
    }

    public String getEstadoVenta() {
        return estadoVenta;
    }

    public void setEstadoVenta(String estadoVenta) {
        this.estadoVenta = estadoVenta;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Integer getCantidadProductos() {
        return cantidadProductos;
    }

    public void setCantidadProductos(Integer cantidadProductos) {
        this.cantidadProductos = cantidadProductos;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
    }

    public String getImagenesIds() {
        return imagenesIds;
    }

    public void setImagenesIds(String imagenesIds) {
        this.imagenesIds = imagenesIds;
    }

    public String getImagenes() {
        return imagenes;
    }

    public void setImagenes(String imagenes) {
        this.imagenes = imagenes;
    }
}