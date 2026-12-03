package com.backend.Backend.tablas.carro.entidad;

import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="carro")
public class Carro {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="usuario_id")
    @JsonIgnoreProperties({"carroProductoUsuario"})
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"carroProductoUsuario"})
    private Producto producto;

    @Column(name="tallas_seleccionadas", nullable= false, length=300)
    private String tallasSeleccionadas;

    @Column(name="colores_seleccionados", nullable= false, length=300)
    private String coloresSeleccionados;

    public Carro(){}

    public Carro(Long id, Usuario usuario, Producto producto, String tallasSeleccionadas, String coloresSeleccionados) {
        this.id = id;
        this.usuario = usuario;
        this.producto = producto;
        this.tallasSeleccionadas = tallasSeleccionadas;
        this.coloresSeleccionados = coloresSeleccionados;
    }

    public Carro(Usuario usuario, Producto producto, String tallasSeleccionadas, String coloresSeleccionados) {
        this.usuario = usuario;
        this.producto = producto;
        this.tallasSeleccionadas = tallasSeleccionadas;
        this.coloresSeleccionados = coloresSeleccionados;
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

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }

    public String getTallasSeleccionadas() {
        return tallasSeleccionadas;
    }

    public void setTallasSeleccionadas(String tallasSeleccionadas) {
        this.tallasSeleccionadas = tallasSeleccionadas;
    }

    public String getColoresSeleccionados() {
        return coloresSeleccionados;
    }

    public void setColoresSeleccionados(String coloresSeleccionados) {
        this.coloresSeleccionados = coloresSeleccionados;
    }
}