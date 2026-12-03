package com.backend.Backend.tablas.historiales.entidad;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.ventas.entidad.Venta;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="historiales_salida")
public class HistorialSalida {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "historial_id")
    @JsonIgnoreProperties({ "historial" })
    private Historial historial;

    @ManyToOne
    @JoinColumn(name = "producto_id")
    @JsonIgnoreProperties({ "productos" })
    private Producto producto;

    @OneToOne
    @JoinColumn(name = "venta_id")
    @JsonIgnoreProperties({ "venta" })
    private Venta venta;

    @Column(name="cantidad")
    private Integer cantidad;

    @Column(name="total")
    private Double total;

    public HistorialSalida(){}

    public HistorialSalida(Long id, Historial historial, Producto producto, Venta venta, Integer cantidad,
            Double total) {
        this.id = id;
        this.historial = historial;
        this.producto = producto;
        this.venta = venta;
        this.cantidad = cantidad;
        this.total = total;
    }

    public HistorialSalida(Historial historial, Producto producto, Venta venta, Integer cantidad, Double total) {
        this.historial = historial;
        this.producto = producto;
        this.venta = venta;
        this.cantidad = cantidad;
        this.total = total;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Historial getHistorial() {
        return historial;
    }

    public void setHistorial(Historial historial) {
        this.historial = historial;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }

    public Venta getVenta() {
        return venta;
    }

    public void setVenta(Venta venta) {
        this.venta = venta;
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