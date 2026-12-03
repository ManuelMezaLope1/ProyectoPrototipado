package com.backend.Backend.tablas.promociones.entidad;

import java.time.LocalDate;
import java.util.List;

import com.backend.Backend.tablas.intermediarias.promocionCategoria.entidad.PromocionCategoria;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad.PromocionColeccion;
import com.backend.Backend.tablas.intermediarias.promocionProducto.entidad.PromocionProducto;
import com.backend.Backend.tablas.tipoPromociones.entidad.TipoPromocion;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "promociones")
public class Promocion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", length = 400)
    private String nombre;

    @ManyToOne
    @JoinColumn(name = "tipo_promocion_id")
    @JsonIgnoreProperties({ "promocion" })
    private TipoPromocion tipoPromociones;

    @Column(name = "descuento")
    private Double descuento;

    @Column(name = "fecha_inicio")
    private LocalDate fechaInicio;

    @Column(name = "fecha_fin")
    private LocalDate fechaFin;

    @Column(name = "estado_promocion")
    private String estadoPromocion;

    @OneToMany(mappedBy = "promocion")
    @JsonIgnoreProperties({ "promocion" })
    private List<PromocionColeccion> promocionColeccion;

    @OneToMany(mappedBy = "promocion")
    @JsonIgnoreProperties({ "promocion" })
    private List<PromocionProducto> promocionProducto;

    @OneToMany(mappedBy = "promocion")
    @JsonIgnoreProperties({ "promocion" })
    private List<PromocionCategoria> promocionCategoria;

    public Promocion() {}

    public Promocion(Long id, String nombre, TipoPromocion tipoPromociones, Double descuento, LocalDate fechaInicio,
            LocalDate fechaFin, String estadoPromocion, List<PromocionColeccion> promocionColeccion,
            List<PromocionProducto> promocionProducto, List<PromocionCategoria> promocionCategoria) {
        this.id = id;
        this.nombre = nombre;
        this.tipoPromociones = tipoPromociones;
        this.descuento = descuento;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.estadoPromocion = estadoPromocion;
        this.promocionColeccion = promocionColeccion;
        this.promocionProducto = promocionProducto;
        this.promocionCategoria = promocionCategoria;
    }

    public Promocion(String nombre, TipoPromocion tipoPromociones, Double descuento, LocalDate fechaInicio,
            LocalDate fechaFin, String estadoPromocion, List<PromocionColeccion> promocionColeccion,
            List<PromocionProducto> promocionProducto, List<PromocionCategoria> promocionCategoria) {
        this.nombre = nombre;
        this.tipoPromociones = tipoPromociones;
        this.descuento = descuento;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.estadoPromocion = estadoPromocion;
        this.promocionColeccion = promocionColeccion;
        this.promocionProducto = promocionProducto;
        this.promocionCategoria = promocionCategoria;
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

    public TipoPromocion getTipoPromociones() {
        return tipoPromociones;
    }

    public void setTipoPromociones(TipoPromocion tipoPromociones) {
        this.tipoPromociones = tipoPromociones;
    }

    public Double getDescuento() {
        return descuento;
    }

    public void setDescuento(Double descuento) {
        this.descuento = descuento;
    }

    public LocalDate getFechaInicio() {
        return fechaInicio;
    }

    public void setFechaInicio(LocalDate fechaInicio) {
        this.fechaInicio = fechaInicio;
    }

    public LocalDate getFechaFin() {
        return fechaFin;
    }

    public void setFechaFin(LocalDate fechaFin) {
        this.fechaFin = fechaFin;
    }

    public String getEstadoPromocion() {
        return estadoPromocion;
    }

    public void setEstadoPromocion(String estadoPromocion) {
        this.estadoPromocion = estadoPromocion;
    }

    public List<PromocionColeccion> getPromocionColeccion() {
        return promocionColeccion;
    }

    public void setPromocionColeccion(List<PromocionColeccion> promocionColeccion) {
        this.promocionColeccion = promocionColeccion;
    }

    public List<PromocionProducto> getPromocionProducto() {
        return promocionProducto;
    }

    public void setPromocionProducto(List<PromocionProducto> promocionProducto) {
        this.promocionProducto = promocionProducto;
    }

    public List<PromocionCategoria> getPromocionCategoria() {
        return promocionCategoria;
    }

    public void setPromocionCategoria(List<PromocionCategoria> promocionCategoria) {
        this.promocionCategoria = promocionCategoria;
    }
}