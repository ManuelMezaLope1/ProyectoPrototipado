package com.backend.Backend.tablas.websocket.modelo;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.backend.Backend.tablas.productos.entidad.Producto;

import jakarta.persistence.*;

@Entity
@Table(name="notificacion")
public class Notificacion {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @Column(name="tipo", nullable=false, length=500)
    private String tipo;

    @Column(name="titulo", nullable=false, length=500)
    private String titulo;

    @Column(name="mensaje", nullable=false, length=700)
    private String mensaje;

    @Column(name="estado", nullable=false, length=300)
    private String estado;

    @ManyToOne
    @JoinColumn(name="producto_id")
    @JsonIgnoreProperties({"notificacion"})
    private Producto producto;

    @Column(name="fecha_creacion", nullable=false, length=100)
    private String fecha_creacion;

    public Notificacion(){}

    public Notificacion(Long id, String tipo, String titulo, String mensaje, String estado, Producto producto,
            String fecha_creacion) {
        this.id = id;
        this.tipo = tipo;
        this.titulo = titulo;
        this.mensaje = mensaje;
        this.estado = estado;
        this.producto = producto;
        this.fecha_creacion = fecha_creacion;
    }

    public Notificacion(String tipo, String titulo, String mensaje, String estado, Producto producto,
            String fecha_creacion) {
        this.tipo = tipo;
        this.titulo = titulo;
        this.mensaje = mensaje;
        this.estado = estado;
        this.producto = producto;
        this.fecha_creacion = fecha_creacion;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }

    public String getFecha_creacion() {
        return fecha_creacion;
    }

    public void setFecha_creacion(String fecha_creacion) {
        this.fecha_creacion = fecha_creacion;
    }
}