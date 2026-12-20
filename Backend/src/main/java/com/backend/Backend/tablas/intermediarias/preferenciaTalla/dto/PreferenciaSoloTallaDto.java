package com.backend.Backend.tablas.intermediarias.preferenciaTalla.dto;

public class PreferenciaSoloTallaDto {
    private Long tallaId;

    public PreferenciaSoloTallaDto(Long tallaId) {
        this.tallaId = tallaId;
    }

    public Long getTallaId() {
        return tallaId;
    }

    public void setTallaId(Long tallaId) {
        this.tallaId = tallaId;
    }
}
