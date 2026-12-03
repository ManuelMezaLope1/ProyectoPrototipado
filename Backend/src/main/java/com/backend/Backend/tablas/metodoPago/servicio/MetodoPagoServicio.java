package com.backend.Backend.tablas.metodoPago.servicio;

import java.util.List;

import com.backend.Backend.tablas.metodoPago.entidad.MetodoPago;

public interface MetodoPagoServicio {
    List<MetodoPago> obtenerTodosLosMetodosPago();
}