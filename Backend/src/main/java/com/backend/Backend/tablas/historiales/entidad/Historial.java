package com.backend.Backend.tablas.historiales.entidad;

import jakarta.persistence.*;

@Entity
@Table(name="historiales")
public class Historial {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="fecha", nullable=false)
    private String fecha;

    @Column(name="tipo", nullable=false)
    private String tipo;

    @Column(name="cantidad_productos", nullable=false)
    private Integer cantidad_productos;

    @Column(name="total", nullable=false)
    private Double total;

    public Historial(){}

    public Historial(Long id, String fecha, String tipo, Integer cantidad_productos, Double total) {
        this.id = id;
        this.fecha = fecha;
        this.tipo = tipo;
        this.cantidad_productos = cantidad_productos;
        this.total = total;
    }

    public Historial(String fecha, String tipo, Integer cantidad_productos, Double total) {
        this.fecha = fecha;
        this.tipo = tipo;
        this.cantidad_productos = cantidad_productos;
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

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public Integer getCantidad_productos() {
        return cantidad_productos;
    }

    public void setCantidad_productos(Integer cantidad_productos) {
        this.cantidad_productos = cantidad_productos;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }
}