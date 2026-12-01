package com.backend.Backend.tablas.intermediarias.productoImagen.entidad;

import com.backend.Backend.tablas.imagenes.entidad.Imagen;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="producto_imagen")
public class ProductoImagen {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"productoImagen"})
    private Producto producto;

    @ManyToOne
    @JoinColumn(name="imagen_id")
    @JsonIgnoreProperties({"productoImagen"})
    private Imagen imagen;

    public ProductoImagen() {}

    public ProductoImagen(Long id, Producto producto, Imagen imagen) {
        this.id = id;
        this.producto = producto;
        this.imagen = imagen;
    }

    public ProductoImagen(Producto producto, Imagen imagen) {
        this.producto = producto;
        this.imagen = imagen;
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

    public Imagen getImagen() {
        return imagen;
    }

    public void setImagen(Imagen imagen) {
        this.imagen = imagen;
    }
}