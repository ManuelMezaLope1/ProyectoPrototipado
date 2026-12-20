package com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad;

import com.backend.Backend.tablas.tallas.entidad.Talla;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="preferencia_talla")
public class PreferenciaTalla {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

   @ManyToOne
    @JoinColumn(name="usuario_id")
    @JsonIgnoreProperties({"preferenciaTalla"})
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name="talla_id")
    @JsonIgnoreProperties({"productoTalla"})
    private Talla talla;

    public PreferenciaTalla(){}

    public PreferenciaTalla(Long id, Usuario usuario, Talla talla) {
        this.id = id;
        this.usuario = usuario;
        this.talla = talla;
    }

    public PreferenciaTalla(Usuario usuario, Talla talla) {
        this.usuario = usuario;
        this.talla = talla;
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

    public Talla getTalla() {
        return talla;
    }

    public void setTalla(Talla talla) {
        this.talla = talla;
    }
}