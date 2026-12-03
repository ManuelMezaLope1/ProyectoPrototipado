package com.backend.Backend.tablas.carro.dto;

public class CarroCompletoDto {
    private Long id;
    private String nombre;
    private Long categoriaId;
    private String categoria;
    private Integer cantidad;
    private String descripcion;
    private Double precioCompra;
    private Double precioVenta;
    private Long coleccionId;
    private String coleccion;
    private String material;
    private String tallasIds;
    private String tallas;
    private String imagenesIds;
    private String imagenes;
    private String coloresIds;
    private String colores;
    private String hexs;
    private String tallasSeleccionadas;
    private String coloresSeleccionados;
    
    public CarroCompletoDto(Long id, String nombre, Long categoriaId, String categoria, Integer cantidad,
            String descripcion, Double precioCompra, Double precioVenta, Long coleccionId, String coleccion,
            String material, String tallasIds, String tallas, String imagenesIds, String imagenes, String coloresIds,
            String colores, String hexs, String tallasSeleccionadas, String coloresSeleccionados) {
        this.id = id;
        this.nombre = nombre;
        this.categoriaId = categoriaId;
        this.categoria = categoria;
        this.cantidad = cantidad;
        this.descripcion = descripcion;
        this.precioCompra = precioCompra;
        this.precioVenta = precioVenta;
        this.coleccionId = coleccionId;
        this.coleccion = coleccion;
        this.material = material;
        this.tallasIds = tallasIds;
        this.tallas = tallas;
        this.imagenesIds = imagenesIds;
        this.imagenes = imagenes;
        this.coloresIds = coloresIds;
        this.colores = colores;
        this.hexs = hexs;
        this.tallasSeleccionadas = tallasSeleccionadas;
        this.coloresSeleccionados = coloresSeleccionados;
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

    public Long getCategoriaId() {
        return categoriaId;
    }

    public void setCategoriaId(Long categoriaId) {
        this.categoriaId = categoriaId;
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

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Double getPrecioCompra() {
        return precioCompra;
    }

    public void setPrecioCompra(Double precioCompra) {
        this.precioCompra = precioCompra;
    }

    public Double getPrecioVenta() {
        return precioVenta;
    }

    public void setPrecioVenta(Double precioVenta) {
        this.precioVenta = precioVenta;
    }

    public Long getColeccionId() {
        return coleccionId;
    }

    public void setColeccionId(Long coleccionId) {
        this.coleccionId = coleccionId;
    }

    public String getColeccion() {
        return coleccion;
    }

    public void setColeccion(String coleccion) {
        this.coleccion = coleccion;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public String getTallasIds() {
        return tallasIds;
    }

    public void setTallasIds(String tallasIds) {
        this.tallasIds = tallasIds;
    }

    public String getTallas() {
        return tallas;
    }

    public void setTallas(String tallas) {
        this.tallas = tallas;
    }

    public String getImagenesIds() {
        return imagenesIds;
    }

    public void setImagenesIds(String imagenesIds) {
        this.imagenesIds = imagenesIds;
    }

    public String getImagenes() {
        return imagenes;
    }

    public void setImagenes(String imagenes) {
        this.imagenes = imagenes;
    }

    public String getColoresIds() {
        return coloresIds;
    }

    public void setColoresIds(String coloresIds) {
        this.coloresIds = coloresIds;
    }

    public String getColores() {
        return colores;
    }

    public void setColores(String colores) {
        this.colores = colores;
    }

    public String getHexs() {
        return hexs;
    }

    public void setHexs(String hexs) {
        this.hexs = hexs;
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