package com.backend.Backend.tablas.intermediarias.promocionProducto.entidad;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="promocion_producto")
public class PromocionProducto {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="promocion_id")
    @JsonIgnoreProperties({"promocionProducto"})
    private Promocion promocion;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"promocionProducto"})
    private Producto producto;

    public PromocionProducto(){}

    public PromocionProducto(Long id, Promocion promocion, Producto producto) {
        this.id = id;
        this.promocion = promocion;
        this.producto = producto;
    }

    public PromocionProducto(Promocion promocion, Producto producto) {
        this.promocion = promocion;
        this.producto = producto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Promocion getPromocion() {
        return promocion;
    }

    public void setPromocion(Promocion promocion) {
        this.promocion = promocion;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }
}