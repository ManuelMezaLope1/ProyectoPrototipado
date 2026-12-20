package com.backend.Backend.tablas.intermediarias.preferenciaColor.dto;

public class PreferenciaColorRespuestaDto {
    private Long id;
    private Long usuarioId;
    private Long colorId;

    public PreferenciaColorRespuestaDto(Long id, Long usuarioId,Long colorId) {
        this.id = id;
        this.usuarioId = usuarioId;
        this.colorId = colorId;
    }

    public Long getId() {
        return id;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public Long getColorId() {
        return colorId;
    }   
}