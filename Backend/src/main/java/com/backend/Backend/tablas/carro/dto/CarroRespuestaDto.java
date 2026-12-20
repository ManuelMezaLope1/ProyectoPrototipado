package com.backend.Backend.tablas.carro.dto;

public class CarroRespuestaDto {
    private Long id;
    private String coloresSeleccionados;
    private String tallasSeleccionadas;
    private Long usuarioId;
    private Long productoId;
    
    public CarroRespuestaDto(Long id, String coloresSeleccionados, String tallasSeleccionadas, Long usuarioId,
            Long productoId) {
        this.id = id;
        this.coloresSeleccionados = coloresSeleccionados;
        this.tallasSeleccionadas = tallasSeleccionadas;
        this.usuarioId = usuarioId;
        this.productoId = productoId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getColoresSeleccionados() {
        return coloresSeleccionados;
    }

    public void setColoresSeleccionados(String coloresSeleccionados) {
        this.coloresSeleccionados = coloresSeleccionados;
    }

    public String getTallasSeleccionadas() {
        return tallasSeleccionadas;
    }

    public void setTallasSeleccionadas(String tallasSeleccionadas) {
        this.tallasSeleccionadas = tallasSeleccionadas;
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
}