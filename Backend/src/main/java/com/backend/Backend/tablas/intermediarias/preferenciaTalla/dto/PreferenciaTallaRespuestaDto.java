package com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto;

public class PreferenciaTallaRespuestaDto {
    private Long id;
    private Long usuarioId;
    private Long tallaId;

    public PreferenciaTallaRespuestaDto(Long id, Long usuarioId, Long tallaId) {
        this.id = id;
        this.usuarioId = usuarioId;
        this.tallaId = tallaId;
    }

    public Long getId() {
        return id;
    }

    public Long getUsuarioId() {
        return usuarioId;
    }

    public Long getTallaId() {
        return tallaId;
    }
}