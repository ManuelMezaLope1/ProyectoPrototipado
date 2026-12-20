package com.backend.Backend.tablas.historiales.dto;

public class DetallesHistorialSalidaDto {
    private Long id;
    private String nombre;
    private String categoria;
    private Integer cantidad;
    private Double total;
    private String metodoPago;
    private String direccion;
    private String usuario;
    private String username;
    private String estadoVenta;
    private String imagenes;
    
    public DetallesHistorialSalidaDto(Long id, String nombre, String categoria, Integer cantidad, Double total,
            String metodoPago, String direccion, String usuario, String username, String estadoVenta, String imagenes) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.cantidad = cantidad;
        this.total = total;
        this.metodoPago = metodoPago;
        this.direccion = direccion;
        this.usuario = usuario;
        this.username = username;
        this.estadoVenta = estadoVenta;
        this.imagenes = imagenes;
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

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public String getMetodoPago() {
        return metodoPago;
    }

    public void setMetodoPago(String metodoPago) {
        this.metodoPago = metodoPago;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public String getUsuario() {
        return usuario;
    }

    public void setUsuario(String usuario) {
        this.usuario = usuario;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEstadoVenta() {
        return estadoVenta;
    }

    public void setEstadoVenta(String estadoVenta) {
        this.estadoVenta = estadoVenta;
    }

    public String getImagenes() {
        return imagenes;
    }

    public void setImagenes(String imagenes) {
        this.imagenes = imagenes;
    }
}