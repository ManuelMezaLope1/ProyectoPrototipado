package com.backend.Backend.tablas.tallas.dto;

public class TallaDto {
    private Long id;
    private String talla;
    private String tipo_talla;

    public TallaDto(Long id, String talla, String tipo_talla) {
        this.id=id;
        this.talla = talla;
        this.tipo_talla = tipo_talla;
    }

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getTalla() {
        return talla;
    }
    public void setTalla(String talla) {
        this.talla = talla;
    }
    public String getTipo_talla() {
        return tipo_talla;
    }
    public void setTipo_talla(String tipo_talla) {
        this.tipo_talla = tipo_talla;
    }
}