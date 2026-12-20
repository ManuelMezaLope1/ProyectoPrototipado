package com.backend.Backend.tablas.imagenes.entidad;

import java.time.LocalDateTime;
import java.util.List;

import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.intermediarias.productoImagen.entidad.ProductoImagen;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "imagenes")
public class Imagen {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 300)
    private String nombre;

    @Column(name = "url", nullable = false, length = 300)
    private String url;

    @Column(name = "tipo", nullable = false, length = 300)
    private String tipo;

    @OneToMany(mappedBy = "imagen", fetch=FetchType.EAGER)
    public List<Coleccion> coleccion;

    @Column(name = "fechaRegistro")
    private LocalDateTime fechaRegistro;

    @PrePersist
    public void prePersist() {
        fechaRegistro = LocalDateTime.now();
    }

    @OneToMany(mappedBy = "imagen")
    @JsonIgnoreProperties({ "imagen" })
    private List<ProductoImagen> productoImagen;

    public Imagen(){}

    public Imagen(Long id, String nombre, String url, String tipo, List<Coleccion> coleccion,
            LocalDateTime fechaRegistro, List<ProductoImagen> productoImagen) {
        this.id = id;
        this.nombre = nombre;
        this.url = url;
        this.tipo = tipo;
        this.coleccion = coleccion;
        this.fechaRegistro = fechaRegistro;
        this.productoImagen=productoImagen;
    }

    public Imagen(String nombre, String url, String tipo, List<Coleccion> coleccion, LocalDateTime fechaRegistro, List<ProductoImagen> productoImagen) {
        this.nombre = nombre;
        this.url = url;
        this.tipo = tipo;
        this.coleccion = coleccion;
        this.fechaRegistro = fechaRegistro;
        this.productoImagen=productoImagen;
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

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public List<Coleccion> getColeccion() {
        return coleccion;
    }

    public void setColeccion(List<Coleccion> coleccion) {
        this.coleccion = coleccion;
    }

    public LocalDateTime getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(LocalDateTime fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }

    public List<ProductoImagen> getProductoImagen() {
        return productoImagen;
    }

    public void setProductoImagen(List<ProductoImagen> productoImagen) {
        this.productoImagen = productoImagen;
    }
}