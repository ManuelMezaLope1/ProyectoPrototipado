package com.backend.Backend.tablas.categorias.entidad;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.productoCategoria.entidad.PromocionCategoria;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="categorias")
public class Categoria {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 300)
    private String nombre;

    @Column(name = "descripcion", nullable = false, length = 500)
    private String descripcion;

    @OneToMany(mappedBy = "categoria", fetch = FetchType.EAGER)
    public List<Producto> producto;

    @OneToMany(mappedBy = "categoria")
    @JsonIgnoreProperties({ "categoria" })
    private List<PromocionCategoria> promocionCategoria;

    public Categoria() {}

    public Categoria(Long id, String nombre, String descripcion, List<Producto> producto,
            List<PromocionCategoria> promocionCategoria) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.producto = producto;
        this.promocionCategoria = promocionCategoria;
    }

    public Categoria(String nombre, String descripcion, List<Producto> producto,
            List<PromocionCategoria> promocionCategoria) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.producto = producto;
        this.promocionCategoria = promocionCategoria;
    }

    public Long getId() {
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

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public List<Producto> getProducto() {
        return producto;
    }

    public void setProducto(List<Producto> producto) {
        this.producto = producto;
    }

    public List<PromocionCategoria> getPromocionCategoria() {
        return promocionCategoria;
    }

    public void setPromocionCategoria(List<PromocionCategoria> promocionCategoria) {
        this.promocionCategoria = promocionCategoria;
    }
}