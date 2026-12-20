package com.backend.Backend.tablas.intermediarias.productoColor.entidad;

import com.backend.Backend.tablas.colores.entidad.Color;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="producto_color")
public class ProductoColor {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"productoTalla"})
    private Producto producto;

    @ManyToOne
    @JoinColumn(name="color_id")
    @JsonIgnoreProperties({"productoTalla"})
    private Color color;

    public ProductoColor(){}

    public ProductoColor(Long id, Producto producto, Color color) {
        this.id = id;
        this.producto = producto;
        this.color = color;
    }

    public ProductoColor(Producto producto, Color color) {
        this.producto = producto;
        this.color = color;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }

    public Color getColor() {
        return color;
    }

    public void setColor(Color color) {
        this.color = color;
    }
}