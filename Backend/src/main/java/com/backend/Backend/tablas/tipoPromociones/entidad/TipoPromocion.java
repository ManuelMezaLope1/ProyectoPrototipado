package com.backend.Backend.tablas.tipoPromociones.entidad;

import java.util.List;

import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

@Entity
@Table(name="tipo_promociones")
public class TipoPromocion {
    @Id
    @GeneratedValue (strategy=GenerationType.IDENTITY)
    private Long id;

    @Column(name="nombre", length=300)
    private String nombre;

    @JsonIgnore
    @OneToMany(mappedBy = "tipoPromociones", fetch = FetchType.EAGER)
    public List<Promocion> promocion;

    public TipoPromocion(){}

    public TipoPromocion(Long id, String nombre, List<Promocion> promocion) {
        this.id = id;
        this.nombre = nombre;
        this.promocion = promocion;
    }

    public TipoPromocion(String nombre, List<Promocion> promocion) {
        this.nombre = nombre;
        this.promocion = promocion;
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

    public List<Promocion> getPromocion() {
        return promocion;
    }

    public void setPromocion(List<Promocion> promocion) {
        this.promocion = promocion;
    }
}