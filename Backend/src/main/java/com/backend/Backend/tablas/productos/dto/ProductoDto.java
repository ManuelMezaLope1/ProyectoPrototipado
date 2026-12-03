package com.backend.Backend.tablas.productos.dto;

public class ProductoDto {
    private String nombre;
    private String material;
    private Integer cantidad;
    private Double precio_compra;
    private Double precio_venta;
    private String descripcion;
    private Long categoriaId;
    private Long coleccionId;
    
    public ProductoDto(String nombre, String material, Integer cantidad, Double precio_compra, Double precio_venta, String descripcion,
            Long categoriaId, Long coleccionId) {
        this.nombre = nombre;
        this.material = material;
        this.cantidad=cantidad;
        this.precio_compra = precio_compra;
        this.precio_venta = precio_venta;
        this.descripcion = descripcion;
        this.categoriaId = categoriaId;
        this.coleccionId = coleccionId;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad= cantidad;
    }

    public Double getPrecio_compra() {
        return precio_compra;
    }

    public void setPrecio_compra(Double precio_compra) {
        this.precio_compra = precio_compra;
    }

    public Double getPrecio_venta() {
        return precio_venta;
    }

    public void setPrecio_venta(Double precio_venta) {
        this.precio_venta = precio_venta;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Long getCategoriaId() {
        return categoriaId;
    }

    public void setCategoriaId(Long categoriaId) {
        this.categoriaId = categoriaId;
    }

    public Long getColeccionId() {
        return coleccionId;
    }

    public void setColeccionId(Long coleccionId) {
        this.coleccionId = coleccionId;
    }   
}