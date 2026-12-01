package com.backend.Backend.tablas.historiales.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.historiales.dto.DetallesProductosDto;
import com.backend.Backend.tablas.historiales.dto.HistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.ProductoCategoriaDto;
import com.backend.Backend.tablas.historiales.entidad.Historial;
import com.backend.Backend.tablas.historiales.entidad.HistorialEntrada;
import com.backend.Backend.tablas.historiales.repositorio.HistorialEntradaRepositorio;
import com.backend.Backend.tablas.historiales.repositorio.HistorialRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;

@Service
public class HistorialServicioImpl implements HistorialServicio{
    private final HistorialRepositorio historialRepositorio;
    private final ProductoRepositorio productoRepositorio;
    private final HistorialEntradaRepositorio historialEntradaRepositorio;

    public HistorialServicioImpl(HistorialRepositorio historialRepositorio, ProductoRepositorio productoRepositorio, HistorialEntradaRepositorio historialEntradaRepositorio){
        this.historialRepositorio=historialRepositorio;
        this.productoRepositorio=productoRepositorio;
        this.historialEntradaRepositorio=historialEntradaRepositorio;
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
    public List<HistorialEntrada> obtenerHistorialEntrada(){
        return historialEntradaRepositorio.findAll();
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
}