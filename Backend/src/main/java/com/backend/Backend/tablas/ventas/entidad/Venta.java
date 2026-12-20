package com.backend.Backend.tablas.ventas.entidad;

import java.time.LocalDate;

import com.backend.Backend.tablas.metodoPago.entidad.MetodoPago;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="ventas")
public class Venta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    @JsonIgnoreProperties({ "usuarios" })
    private Usuario usuario;

    @Column(name="direccion", nullable=false, length=500)
    private String direccion;

    @ManyToOne
    @JoinColumn(name = "metodo_pago_id")
    @JsonIgnoreProperties({ "MetodoPago" })
    private MetodoPago metodoPago;

    @Column(name="fecha")
    private LocalDate fecha;

    @Column(name="estado_venta")
    private String estadoVenta;

    public Venta(){}

    public Venta(Long id, Usuario usuario, String direccion, MetodoPago metodoPago, LocalDate fecha, String estadoVenta) {
        this.id = id;
        this.usuario = usuario;
        this.direccion = direccion;
        this.metodoPago = metodoPago;
        this.fecha = fecha;
        this.estadoVenta=estadoVenta;
    }

    public Venta(Usuario usuario, String direccion, MetodoPago metodoPago, LocalDate fecha, String estadoVenta) {
        this.usuario = usuario;
        this.direccion = direccion;
        this.metodoPago = metodoPago;
        this.fecha = fecha;
        this.estadoVenta=estadoVenta;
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

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public MetodoPago getMetodoPago() {
        return metodoPago;
    }

    public void setMetodoPago(MetodoPago metodoPago) {
        this.metodoPago = metodoPago;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public String getEstadoVenta() {
        return estadoVenta;
    }

    public void setEstadoVenta(String estadoVenta) {
        this.estadoVenta= estadoVenta;
    }
}