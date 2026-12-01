package com.backend.Backend.tablas.intermediarias.productoTalla.entidad;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.tallas.entidad.Talla;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table (name="producto_talla")
public class ProductoTalla {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"productoTalla"})
    private Producto producto;

    @ManyToOne
    @JoinColumn(name="talla_id")
    @JsonIgnoreProperties({"productoTalla"})
    private Talla talla;

    public ProductoTalla(){}

    public ProductoTalla(Long id, Producto producto, Talla talla) {
        this.id = id;
        this.producto = producto;
        this.talla = talla;
    }

    public ProductoTalla(Producto producto, Talla talla) {
        this.producto = producto;
        this.talla = talla;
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

    public Talla getTalla() {
        return talla;
    }

    public void setTalla(Talla talla) {
        this.talla = talla;
    }
}