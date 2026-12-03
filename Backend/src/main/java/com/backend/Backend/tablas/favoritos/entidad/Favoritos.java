package com.backend.Backend.tablas.favoritos.entidad;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="favoritos")
public class Favoritos {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="usuario_id")
    @JsonIgnoreProperties({"favoritoProductoUsuario"})
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"favoritoProductoUsuario"})
    private Producto producto;

    public Favoritos(){}

    public Favoritos(Long id, Usuario usuario, Producto producto) {
        this.id = id;
        this.usuario = usuario;
        this.producto = producto;
    }

    public Favoritos(Usuario usuario, Producto producto) {
        this.usuario = usuario;
        this.producto = producto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }
}