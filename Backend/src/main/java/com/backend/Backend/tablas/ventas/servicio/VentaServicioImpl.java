package com.backend.Backend.tablas.ventas.servicio;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.metodoPago.entidad.MetodoPago;
import com.backend.Backend.tablas.metodoPago.repositorio.MetodoPagoRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;
import com.backend.Backend.tablas.ventas.dto.VentaDto;
import com.backend.Backend.tablas.ventas.entidad.Venta;
import com.backend.Backend.tablas.ventas.repositorio.VentaRepositorio;

@Service
public class VentaServicioImpl implements VentaServicio{
    private final VentaRepositorio ventaRepositorio;
    private final UsuarioRepositorio usuarioRepositorio;
    private final MetodoPagoRepositorio metodoPagoRepositorio;

    public VentaServicioImpl(VentaRepositorio ventaRepositorio, UsuarioRepositorio usuarioRepositorio, MetodoPagoRepositorio metodoPagoRepositorio){
        this.ventaRepositorio=ventaRepositorio;
        this.usuarioRepositorio=usuarioRepositorio;
        this.metodoPagoRepositorio=metodoPagoRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Venta guardarVenta(@RequestBody VentaDto dto) {
        Venta venta=new Venta();

        venta.setFecha(dto.getFecha());
        venta.setDireccion(dto.getDireccion());

        Usuario usuario=usuarioRepositorio.findById(dto.getUsuarioId()).orElseThrow(() -> new RuntimeException("Usuario no encontrada"));
        MetodoPago metodoPago=metodoPagoRepositorio.findById(dto.getMetodoPagoId()).orElseThrow(() -> new RuntimeException("Método de pago no encontrada"));

        venta.setUsuario(usuario);
        venta.setMetodoPago(metodoPago);

        return ventaRepositorio.save(venta);
    }
}