package com.backend.Backend.tablas.historiales.entidad;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "historiales_entrada")
public class HistorialEntrada {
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

    @Column(name="cantidad")
    private Integer cantidad;

    @Column(name="total")
    private Double total;

    public HistorialEntrada(){}

    public HistorialEntrada(Long id, Historial historial, Producto producto, Integer cantidad, Double total) {
        this.id = id;
        this.historial = historial;
        this.producto = producto;
        this.cantidad = cantidad;
        this.total = total;
    }

    public HistorialEntrada(Historial historial, Producto producto, Integer cantidad, Double total) {
        this.historial = historial;
        this.producto = producto;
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