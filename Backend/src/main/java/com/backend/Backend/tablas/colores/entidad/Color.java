package com.backend.Backend.tablas.colores.entidad;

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

    public Color(){}

    public Color(Long id, String nombre, String hex) {
        this.id = id;
        this.nombre = nombre;
        this.hex = hex;
    }

    public Color(String nombre, String hex) {
        this.nombre = nombre;
        this.hex = hex;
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
}