package com.backend.Backend.tablas.intermediarias.promocionCategoria.entidad;

import com.backend.Backend.tablas.categorias.entidad.Categoria;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="promocion_categoria")
public class PromocionCategoria {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="promocion_id")
    @JsonIgnoreProperties({"promocionCategoria"})
    private Promocion promocion;

    @ManyToOne
    @JoinColumn(name="categoria_id")
    @JsonIgnoreProperties({"promocionCategoria"})
    private Categoria categoria;   

    public PromocionCategoria(){}

    public PromocionCategoria(Long id, Promocion promocion, Categoria categoria) {
        this.id = id;
        this.promocion = promocion;
        this.categoria = categoria;
    }

    public PromocionCategoria(Promocion promocion, Categoria categoria) {
        this.promocion = promocion;
        this.categoria = categoria;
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

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }
}