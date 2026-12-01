package com.backend.Backend.tablas.intermediarias.promocionColeccion.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.colecciones.repositorio.ColeccionRepositorio;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.dto.PromocionColeccionDto;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.entidad.PromocionColeccion;
import com.backend.Backend.tablas.intermediarias.promocionColeccion.repositorio.PromocionColeccionRepositorio;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.backend.Backend.tablas.promociones.repositorio.PromocionRepositorio;

import jakarta.transaction.Transactional;

@Service
public class PromocionColeccionServicioImpl implements PromocionColeccionServicio{
    private final PromocionColeccionRepositorio promocionColeccionRepositorio;
    private final PromocionRepositorio promocionRepositorio;
    private final ColeccionRepositorio coleccionRepositorio;

    public PromocionColeccionServicioImpl(PromocionColeccionRepositorio promocionColeccionRepositorio, PromocionRepositorio promocionRepositorio, ColeccionRepositorio coleccionRepositorio){
        this.promocionColeccionRepositorio=promocionColeccionRepositorio;
        this.promocionRepositorio=promocionRepositorio;
        this.coleccionRepositorio=coleccionRepositorio;
    }

    @Override
    @Transactional
    public List<PromocionColeccion> guardarPromocionColeccion(List<PromocionColeccionDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos una talla.");
        }

        Long promocionId = relaciones.get(0).getPromocionId();

        boolean promocionInvalida = relaciones.stream()
                .anyMatch(dto -> !promocionId.equals(dto.getPromocionId()));

        if (promocionInvalida) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer a la misma promoción."
            );
        }

        promocionColeccionRepositorio.deleteByPromocionId(promocionId);

        List<PromocionColeccion> lista = new ArrayList<>();

        for (PromocionColeccionDto dto : relaciones) {
            Promocion promocion = promocionRepositorio.findById(dto.getPromocionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Promocion no encontrado"));

            Coleccion coleccion = coleccionRepositorio.findById(dto.getColeccionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Coleccion no encontrado"));

            PromocionColeccion pt = new PromocionColeccion();
            pt.setPromocion(promocion);
            pt.setColeccion(coleccion);

            lista.add(pt);
        }

        return promocionColeccionRepositorio.saveAll(lista);
    }
}