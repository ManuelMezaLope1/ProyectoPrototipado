package com.backend.Backend.tablas.distritos.servicio;

import java.util.List;

import com.backend.Backend.tablas.distritos.entidad.Distrito;

public interface DistritoServicio {
    List<Distrito> obtenerTodosLosDistritos();
}