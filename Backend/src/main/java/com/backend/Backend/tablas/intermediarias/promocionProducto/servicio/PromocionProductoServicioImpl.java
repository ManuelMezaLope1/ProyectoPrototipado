package com.backend.Backend.tablas.intermediarias.promocionProducto.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.intermediarias.promocionProducto.dto.PromocionProductoDto;
import com.backend.Backend.tablas.intermediarias.promocionProducto.entidad.PromocionProducto;
import com.backend.Backend.tablas.intermediarias.promocionProducto.repositorio.PromocionProductoRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.backend.Backend.tablas.promociones.repositorio.PromocionRepositorio;

import jakarta.transaction.Transactional;

@Service
public class PromocionProductoServicioImpl implements PromocionProductoServicio{
    private final PromocionProductoRepositorio promocionProductoRepositorio;
    private final PromocionRepositorio promocionRepositorio;
    private final ProductoRepositorio productoRepositorio;

    public PromocionProductoServicioImpl(PromocionProductoRepositorio promocionProductoRepositorio, PromocionRepositorio promocionRepositorio, ProductoRepositorio productoRepositorio){
        this.promocionProductoRepositorio=promocionProductoRepositorio;
        this.promocionRepositorio=promocionRepositorio;
        this.productoRepositorio=productoRepositorio;
    }

    @Override
    @Transactional
    public List<PromocionProducto> guardarPromocionProducto(List<PromocionProductoDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos un producto.");
        }

        Long promocionId = relaciones.get(0).getPromocionId();

        boolean promocionInvalida = relaciones.stream()
                .anyMatch(dto -> !promocionId.equals(dto.getPromocionId()));

        if (promocionInvalida) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer a la misma promoción."
            );
        }

        promocionProductoRepositorio.deleteByPromocionId(promocionId);

        List<PromocionProducto> lista = new ArrayList<>();

        for (PromocionProductoDto dto : relaciones) {
            Promocion promocion = promocionRepositorio.findById(dto.getPromocionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Promocion no encontrado"));

            Producto producto = productoRepositorio.findById(dto.getProductoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

            PromocionProducto pt = new PromocionProducto();
            pt.setPromocion(promocion);
            pt.setProducto(producto);

            lista.add(pt);
        }

        return promocionProductoRepositorio.saveAll(lista);
    }
}