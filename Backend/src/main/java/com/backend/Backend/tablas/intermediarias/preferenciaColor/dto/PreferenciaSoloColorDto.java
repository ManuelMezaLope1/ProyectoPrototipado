package com.backend.Backend.tablas.intermediarias.preferenciaColor.dto;

public class PreferenciaSoloColorDto {
    private Long colorId;

    public PreferenciaSoloColorDto(Long colorId) {
        this.colorId = colorId;
    }

    public Long getColorId() {
        return colorId;
    }

    public void setColorId(Long colorId) {
        this.colorId = colorId;
    }
}