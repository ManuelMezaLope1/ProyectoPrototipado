package com.backend.Backend.tablas.direcciones.entidad;

import com.backend.Backend.tablas.distritos.entidad.Distrito;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="direcciones")
public class Direccion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 300)
    private String nombre;

    @ManyToOne
    @JoinColumn(name="distrito_id")
    @JsonIgnoreProperties({"direccion"})
    private Distrito distrito;

    @Column(name = "direccion", nullable = false, length = 500)
    private String direccion;

    @ManyToOne
    @JoinColumn(name="usuario_id")
    @JsonIgnoreProperties({"direccion"})
    private Usuario usuario;

    public Direccion(){}

    public Direccion(Long id, String nombre, Distrito distrito, String direccion, Usuario usuario) {
        this.id = id;
        this.nombre = nombre;
        this.distrito = distrito;
        this.direccion = direccion;
        this.usuario = usuario;
    }

    public Direccion(String nombre, Distrito distrito, String direccion, Usuario usuario) {
        this.nombre = nombre;
        this.distrito = distrito;
        this.direccion = direccion;
        this.usuario = usuario;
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

    public Distrito getDistrito() {
        return distrito;
    }

    public void setDistrito(Distrito distrito) {
        this.distrito = distrito;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }
}