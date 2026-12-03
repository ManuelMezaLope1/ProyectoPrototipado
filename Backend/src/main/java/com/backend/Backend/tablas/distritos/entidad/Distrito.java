package com.backend.Backend.tablas.distritos.entidad;

import jakarta.persistence.*;

@Entity
@Table(name="distritos")
public class Distrito {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 300)
    private String nombre;

    public Distrito(){}

    public Distrito(Long id, String nombre) {
        this.id = id;
        this.nombre = nombre;
    }

    public Distrito(String nombre) {
        this.nombre = nombre;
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
}