package com.backend.Backend.tablas.tallas.entidad;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad.PreferenciaTalla;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="tallas")
public class Talla {
    @Id
    @GeneratedValue (strategy=GenerationType.IDENTITY)
    private Long id;

    @Column(name="talla", nullable=false, length=100)
    private String talla;

    @Column(name="tipo_talla", nullable=false, length=100)
    private String tipo_talla;

    @OneToMany(mappedBy = "talla")
    @JsonIgnoreProperties({ "talla" })
    private List<ProductoTalla> productoTalla;

    @OneToMany(mappedBy = "talla")
    @JsonIgnoreProperties({ "talla" })
    private List<PreferenciaTalla> preferenciaTalla;

    public Talla(){}

    public Talla(Long id, String talla, String tipo_talla, List<ProductoTalla> productoTalla,
            List<PreferenciaTalla> preferenciaTalla) {
        this.id = id;
        this.talla = talla;
        this.tipo_talla = tipo_talla;
        this.productoTalla = productoTalla;
        this.preferenciaTalla = preferenciaTalla;
    }

    public Talla(String talla, String tipo_talla, List<ProductoTalla> productoTalla,
            List<PreferenciaTalla> preferenciaTalla) {
        this.talla = talla;
        this.tipo_talla = tipo_talla;
        this.productoTalla = productoTalla;
        this.preferenciaTalla = preferenciaTalla;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTalla() {
        return talla;
    }

    public void setTalla(String talla) {
        this.talla = talla;
    }

    public String getTipo_talla() {
        return tipo_talla;
    }

    public void setTipo_talla(String tipo_talla) {
        this.tipo_talla = tipo_talla;
    }

    public List<ProductoTalla> getProductoTalla() {
        return productoTalla;
    }

    public void setProductoTalla(List<ProductoTalla> productoTalla) {
        this.productoTalla = productoTalla;
    }

    public List<PreferenciaTalla> getPreferenciaTalla() {
        return preferenciaTalla;
    }

    public void setPreferenciaTalla(List<PreferenciaTalla> preferenciaTalla) {
        this.preferenciaTalla = preferenciaTalla;
    }
}