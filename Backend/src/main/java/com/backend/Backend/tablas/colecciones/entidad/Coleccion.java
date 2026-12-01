package com.backend.Backend.tablas.colecciones.entidad;

import java.util.List;

import com.backend.Backend.tablas.imagenes.entidad.Imagen;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad.PromocionColeccion;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="colecciones")
public class Coleccion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "titulo", nullable = false, length = 300)
    private String titulo;

    @Column(name="descripcion", nullable=false, length=600)
    private String descripcion;

    @ManyToOne
    @JoinColumn(name="imagen_id")
    @JsonIgnoreProperties({"coleccion"})
    private Imagen imagen;

    @Column(name="principal")
    private String principal;

    @OneToMany(mappedBy = "coleccion")
    @JsonIgnoreProperties({ "coleccion" })
    private List<PromocionColeccion> promocionColeccion;

    public Coleccion(){}

    public Coleccion(Long id, String titulo, String descripcion, Imagen imagen, String principal) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.imagen = imagen;
        this.principal = principal;
    }

    public Coleccion(String titulo, String descripcion, Imagen imagen, String principal) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.imagen = imagen;
        this.principal = principal;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Imagen getImagen() {
        return imagen;
    }

    public void setImagen(Imagen imagen) {
        this.imagen = imagen;
    }

    public String getPrincipal() {
        return principal;
    }

    public void setPrincipal(String principal) {
        this.principal = principal;
    }
}