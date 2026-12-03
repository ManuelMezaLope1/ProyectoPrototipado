package com.backend.Backend.tablas.ventas.servicio;

import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.ventas.dto.VentaDto;
import com.backend.Backend.tablas.ventas.entidad.Venta;

public interface VentaServicio {
    Venta guardarVenta(@RequestBody VentaDto dto);
}