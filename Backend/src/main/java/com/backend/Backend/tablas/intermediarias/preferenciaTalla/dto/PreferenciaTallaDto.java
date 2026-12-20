package com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto;

public class PreferenciaTallaDto {
    private Long usuarioId;
    private Long tallaId;

    public PreferenciaTallaDto(Long usuarioId, Long tallaId) {
        this.usuarioId = usuarioId;
        this.tallaId = tallaId;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public Long getTallaId() {
        return tallaId;
    }

    public void setTallaId(Long tallaId) {
        this.tallaId = tallaId;
    }
}