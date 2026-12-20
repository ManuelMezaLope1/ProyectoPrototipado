package com.backend.Backend.tablas.usuarios.modelo;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.backend.Backend.tablas.carro.entidad.Carro;
import com.backend.Backend.tablas.direcciones.entidad.Direccion;
import com.backend.Backend.tablas.favoritos.entidad.Favoritos;
import com.backend.Backend.tablas.intermediarias.preferenciaColor.entidad.PreferenciaColor;
import com.backend.Backend.tablas.intermediarias.preferenciaTalla.entidad.PreferenciaTalla;
import com.backend.Backend.tablas.rol.modelo.Rol;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name="usuarios")
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String apellido;
    private Integer celular;

    @ManyToMany
    @JoinTable(
        name = "usuario_rol", 
        joinColumns = @JoinColumn(name = "usuario_id"), 
        inverseJoinColumns = @JoinColumn(name = "rol_id")
    )
    @JsonIgnoreProperties({"usuario"})
    private List<Rol> roles;

    private String username;
    private String password;

    @OneToMany(mappedBy = "usuario")
    @JsonIgnoreProperties({ "usuario" })
    private List<Favoritos> favoritoProductoUsuario;

    @OneToMany(mappedBy = "usuario")
    @JsonIgnoreProperties({ "usuario" })
    private List<Carro> carroProductoUsuario;

    @OneToMany(mappedBy = "usuario")
    @JsonIgnoreProperties({ "usuario" })
    private List<Direccion> direccion;

    @OneToMany(mappedBy = "usuario")
    @JsonIgnoreProperties({ "usuario" })
    private List<PreferenciaTalla> preferenciaTalla;

    @OneToMany(mappedBy = "usuario")
    @JsonIgnoreProperties({ "usuario" })
    private List<PreferenciaColor> preferenciaColor;

    public Usuario(){}

    public Usuario(Long id, String nombre, String apellido, Integer celular, List<Rol> roles, String username,
            String password, List<Favoritos> favoritoProductoUsuario, List<Carro> carroProductoUsuario,
            List<Direccion> direccion, List<PreferenciaTalla> preferenciaTalla,
            List<PreferenciaColor> preferenciaColor) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.celular = celular;
        this.roles = roles;
        this.username = username;
        this.password = password;
        this.favoritoProductoUsuario = favoritoProductoUsuario;
        this.carroProductoUsuario = carroProductoUsuario;
        this.direccion = direccion;
        this.preferenciaTalla = preferenciaTalla;
        this.preferenciaColor = preferenciaColor;
    }

    public Usuario(String nombre, String apellido, Integer celular, List<Rol> roles, String username, String password,
            List<Favoritos> favoritoProductoUsuario, List<Carro> carroProductoUsuario, List<Direccion> direccion,
            List<PreferenciaTalla> preferenciaTalla, List<PreferenciaColor> preferenciaColor) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.celular = celular;
        this.roles = roles;
        this.username = username;
        this.password = password;
        this.favoritoProductoUsuario = favoritoProductoUsuario;
        this.carroProductoUsuario = carroProductoUsuario;
        this.direccion = direccion;
        this.preferenciaTalla = preferenciaTalla;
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

    public String getApellido() {
        return apellido;
    }

    public void setApellido(String apellido) {
        this.apellido = apellido;
    }

    public Integer getCelular() {
        return celular;
    }

    public void setCelular(Integer celular) {
        this.celular = celular;
    }

    public List<Rol> getRoles() {
        return roles;
    }

    public void setRoles(List<Rol> roles) {
        this.roles = roles;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Favoritos> getFavoritoProductoUsuario() {
        return favoritoProductoUsuario;
    }

    public void setFavoritoProductoUsuario(List<Favoritos> favoritoProductoUsuario) {
        this.favoritoProductoUsuario = favoritoProductoUsuario;
    }

    public List<Carro> getCarroProductoUsuario() {
        return carroProductoUsuario;
    }

    public void setCarroProductoUsuario(List<Carro> carroProductoUsuario) {
        this.carroProductoUsuario = carroProductoUsuario;
    }

    public List<Direccion> getDireccion() {
        return direccion;
    }

    public void setDireccion(List<Direccion> direccion) {
        this.direccion = direccion;
    }

    public List<PreferenciaTalla> getPreferenciaTalla() {
        return preferenciaTalla;
    }

    public void setPreferenciaTalla(List<PreferenciaTalla> preferenciaTalla) {
        this.preferenciaTalla = preferenciaTalla;
    }

    public List<PreferenciaColor> getPreferenciaColor() {
        return preferenciaColor;
    }

    public void setPreferenciaColor(List<PreferenciaColor> preferenciaColor) {
        this.preferenciaColor = preferenciaColor;
    }
}