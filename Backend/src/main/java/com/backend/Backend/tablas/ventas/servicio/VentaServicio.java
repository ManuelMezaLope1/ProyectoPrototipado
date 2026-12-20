package com.backend.Backend.tablas.ventas.servicio;

import java.util.List;

import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.ventas.dto.PedidoDto;
import com.backend.Backend.tablas.ventas.dto.VentaDto;
import com.backend.Backend.tablas.ventas.entidad.Venta;

public interface VentaServicio {
    List<PedidoDto> obtenerPedido(Long usuarioId);
    Venta guardarVenta(@RequestBody VentaDto dto);
}