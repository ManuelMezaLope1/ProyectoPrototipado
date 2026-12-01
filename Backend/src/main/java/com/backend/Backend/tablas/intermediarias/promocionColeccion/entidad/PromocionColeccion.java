package com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad;

import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="promocion_coleccion")
public class PromocionColeccion {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="promocion_id")
    @JsonIgnoreProperties({"promocionColeccion"})
    private Promocion promocion;

    @ManyToOne
    @JoinColumn(name="coleccion_id")
    @JsonIgnoreProperties({"promocionColeccion"})
    private Coleccion coleccion;

    public PromocionColeccion(){}

    public PromocionColeccion(Long id, Promocion promocion, Coleccion coleccion) {
        this.id = id;
        this.promocion = promocion;
        this.coleccion = coleccion;
    }

    public PromocionColeccion(Promocion promocion, Coleccion coleccion) {
        this.promocion = promocion;
        this.coleccion = coleccion;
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

    public Coleccion getColeccion() {
        return coleccion;
    }

    public void setColeccion(Coleccion coleccion) {
        this.coleccion = coleccion;
    }
}