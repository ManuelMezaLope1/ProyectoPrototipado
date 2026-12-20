package com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad;

import com.backend.Backend.tablas.colores.entidad.Color;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
public class PreferenciaColor {
    @Id 
    @GeneratedValue (strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="usuario_id")
    @JsonIgnoreProperties({"preferenciaColor"})
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name="color_id")
    @JsonIgnoreProperties({"preferenciaColor"})
    private Color color;

    public PreferenciaColor(){}

    public PreferenciaColor(Long id, Usuario usuario, Color color) {
        this.id = id;
        this.usuario = usuario;
        this.color = color;
    }

    public PreferenciaColor(Usuario usuario, Color color) {
        this.usuario = usuario;
        this.color = color;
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

    public Color getColor() {
        return color;
    }

    public void setColor(Color color) {
        this.color = color;
    }
}