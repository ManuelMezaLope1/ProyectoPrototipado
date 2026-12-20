package com.backend.Backend.tablas.carro.dto;

public class CarroDto {
    private Long usuarioId;
    private Long productoId;
    private String tallasSeleccionadas;
    private String coloresSeleccionados;
    
    public CarroDto(Long usuarioId, Long productoId, String tallasSeleccionadas, String coloresSeleccionados) {
        this.usuarioId = usuarioId;
        this.productoId = productoId;
        this.tallasSeleccionadas = tallasSeleccionadas;
        this.coloresSeleccionados = coloresSeleccionados;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Long getProductoId() {
        return productoId;
    }

    public void setProductoId(Long productoId) {
        this.productoId = productoId;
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