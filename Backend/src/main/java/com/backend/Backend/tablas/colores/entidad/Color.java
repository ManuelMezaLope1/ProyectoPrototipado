package com.backend.Backend.tablas.colores.entidad;

import java.util.List;

import com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad.PreferenciaColor;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="colores")
public class Color {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 300)
    private String nombre;

    @Column(name = "hex", nullable = false, length = 500)
    private String hex;

    @OneToMany(mappedBy = "color")
    @JsonIgnoreProperties({ "color" })
    private List<PreferenciaColor> preferenciaColor;

    public Color(){}

    public Color(Long id, String nombre, String hex, List<PreferenciaColor> preferenciaColor) {
        this.id = id;
        this.nombre = nombre;
        this.hex = hex;
        this.preferenciaColor = preferenciaColor;
    }

    public Color(String nombre, String hex, List<PreferenciaColor> preferenciaColor) {
        this.nombre = nombre;
        this.hex = hex;
        this.preferenciaColor = preferenciaColor;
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

    public String getHex() {
        return hex;
    }

    public void setHex(String hex) {
        this.hex = hex;
    }

    public List<PreferenciaColor> getPreferenciaColor() {
        return preferenciaColor;
    }

    public void setPreferenciaColor(List<PreferenciaColor> preferenciaColor) {
        this.preferenciaColor = preferenciaColor;
    }
}