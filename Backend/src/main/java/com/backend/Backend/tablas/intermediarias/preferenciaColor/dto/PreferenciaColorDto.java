package com.backend.Backend.tablas.intermediarias.preferenciaColor.dto;

public class PreferenciaColorDto {
    private Long usuarioId;
    private Long colorId;
    
    public PreferenciaColorDto(Long usuarioId, Long colorId) {
        this.usuarioId = usuarioId;
        this.colorId = colorId;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Long getColorId() {
        return colorId;
    }

    public void setColorId(Long colorId) {
        this.colorId = colorId;
    }
}