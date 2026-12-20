package com.backend.Backend.tablas.historiales.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.historiales.dto.DetallesHistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.DetallesHistorialSalidaDto;
import com.backend.Backend.tablas.historiales.dto.DetallesProductosDto;
import com.backend.Backend.tablas.historiales.dto.HistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.HistorialSalidaDto;
import com.backend.Backend.tablas.historiales.dto.PrincipalHistorialDto;
import com.backend.Backend.tablas.historiales.dto.ProductoCategoriaDto;
import com.backend.Backend.tablas.historiales.entidad.Historial;
import com.backend.Backend.tablas.historiales.entidad.HistorialEntrada;
import com.backend.Backend.tablas.historiales.entidad.HistorialSalida;
import com.backend.Backend.tablas.historiales.repositorio.HistorialEntradaRepositorio;
import com.backend.Backend.tablas.historiales.repositorio.HistorialRepositorio;
import com.backend.Backend.tablas.historiales.repositorio.HistorialSalidaRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;
import com.backend.Backend.tablas.ventas.entidad.Venta;
import com.backend.Backend.tablas.ventas.repositorio.VentaRepositorio;

@Service
public class HistorialServicioImpl implements HistorialServicio{
    private final HistorialRepositorio historialRepositorio;
    private final ProductoRepositorio productoRepositorio;
    private final VentaRepositorio ventaRepositorio;
    private final HistorialEntradaRepositorio historialEntradaRepositorio;
    private final HistorialSalidaRepositorio historialSalidaRepositorio;

    public HistorialServicioImpl(HistorialRepositorio historialRepositorio, ProductoRepositorio productoRepositorio, VentaRepositorio ventaRepositorio, HistorialEntradaRepositorio historialEntradaRepositorio, HistorialSalidaRepositorio historialSalidaRepositorio){
        this.historialRepositorio=historialRepositorio;
        this.productoRepositorio=productoRepositorio;
        this.ventaRepositorio=ventaRepositorio;
        this.historialEntradaRepositorio=historialEntradaRepositorio;
        this.historialSalidaRepositorio=historialSalidaRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<ProductoCategoriaDto> obtenerProductoPorCategoria(Long categoriaId) {
        return historialEntradaRepositorio.obtenerProductoPorCategoria(categoriaId);
    }

    @Override
    public List<DetallesProductosDto> obtenerDetallesProducto(Long productoId) {
        return historialEntradaRepositorio.obtenerDetallesProducto(productoId);
    }

    @Override
    public List<Historial> obtenerHistorial() {
        return historialRepositorio.findAll();
    }

    @Override
    public List<DetallesHistorialEntradaDto> obtenerDetallesHistorialEntrada(Long historialId){
        return historialEntradaRepositorio.obtenerDetallesHistorialEntrada(historialId);
    }

    @Override 
    public List<PrincipalHistorialDto> obtenerPrincipalHistorialEntrada(){
        return historialEntradaRepositorio.obtenerPrincipalHistorialEntrada();
    }

    @Override
    public List<DetallesHistorialSalidaDto> obtenerDetallesHistorialSalida(Long historialId) {
        return historialSalidaRepositorio.obtenerDetallesHistorialSalida(historialId);
    }

    @Override
    public List<PrincipalHistorialDto> obtenerPrincipalHistorialSalida(){
        return historialSalidaRepositorio.obtenerPrincipalHistorialSalida();
    }
    
    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Historial guardarHistorial(@RequestBody Historial historial) {
        return historialRepositorio.save(historial);
    }

    @Override
    public List<HistorialEntrada> guardarEntradaLote(@RequestBody List<HistorialEntradaDto> relaciones) {
        List<HistorialEntrada> lista = new ArrayList<>();

        for(HistorialEntradaDto dto: relaciones){
            Historial historial=historialRepositorio.findById(dto.getHistorialId()).orElseThrow(()->new ResourceNotFoundException("Historial no encontrado"));

            Producto producto=productoRepositorio.findById(dto.getProductoId()).orElseThrow(()->new ResourceNotFoundException("Producto no encontrado"));

            HistorialEntrada hp=new HistorialEntrada();
            hp.setHistorial(historial);
            hp.setProducto(producto);
            hp.setCantidad(dto.getCantidad());
            hp.setTotal(dto.getTotal());

            lista.add(hp);
        }        
        
        return historialEntradaRepositorio.saveAll(lista);
    }

    @Override
    public List<HistorialSalida> guardarSalidaLote(@RequestBody List<HistorialSalidaDto> relaciones) {
        List<HistorialSalida> lista = new ArrayList<>();

        for(HistorialSalidaDto dto: relaciones){
            Historial historial=historialRepositorio.findById(dto.getHistorialId()).orElseThrow(()->new ResourceNotFoundException("Historial no encontrado"));

            Producto producto=productoRepositorio.findById(dto.getProductoId()).orElseThrow(()->new ResourceNotFoundException("Producto no encontrado"));

            Venta venta=ventaRepositorio.findById(dto.getVentaId()).orElseThrow(()->new ResourceNotFoundException("Venta no encontrada"));

            HistorialSalida hp=new HistorialSalida();
            hp.setHistorial(historial);
            hp.setProducto(producto);
            hp.setVenta(venta);
            hp.setCantidad(dto.getCantidad());
            hp.setTotal(dto.getTotal());

            lista.add(hp);
        }        
        
        return historialSalidaRepositorio.saveAll(lista);
    }
}