package com.backend.Backend.tablas.intermediarias.promocionCategoria.servicio;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.categorias.entidad.Categoria;
import com.backend.Backend.tablas.categorias.repositorio.CategoriaRepositorio;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.dto.PromocionCategoriaDto;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.entidad.PromocionCategoria;
import com.backend.Backend.tablas.intermediarias.promocionCategoria.repositorio.PromocionCategoriaRepositorio;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.backend.Backend.tablas.promociones.repositorio.PromocionRepositorio;

import jakarta.transaction.Transactional;

@Service
public class PromocionCategoriaServicioImpl implements PromocionCategoriaServicio{
    private final PromocionCategoriaRepositorio promocionCategoriaRepositorio;
    private final PromocionRepositorio promocionRepositorio;
    private final CategoriaRepositorio categoriaRepositorio;

    public PromocionCategoriaServicioImpl(PromocionCategoriaRepositorio promocionCategoriaRepositorio, PromocionRepositorio promocionRepositorio, CategoriaRepositorio categoriaRepositorio){
        this.promocionCategoriaRepositorio=promocionCategoriaRepositorio;
        this.promocionRepositorio=promocionRepositorio;
        this.categoriaRepositorio=categoriaRepositorio;
    }

    @Override
    @Transactional
    public List<PromocionCategoria> guardarPromocionCategoria(List<PromocionCategoriaDto> relaciones) {
        if (relaciones == null || relaciones.isEmpty()) {
            throw new IllegalArgumentException("Debe seleccionar al menos una talla.");
        }

        Long promocionId = relaciones.get(0).getPromocionId();

        boolean promocionInvalida = relaciones.stream()
                .anyMatch(dto -> !promocionId.equals(dto.getPromocionId()));

        if (promocionInvalida) {
            throw new IllegalArgumentException(
                    "Todas las relaciones deben pertenecer a la misma promoción.");
        }

        promocionCategoriaRepositorio.deleteByPromocionId(promocionId);

        List<PromocionCategoria> lista = new ArrayList<>();

        for (PromocionCategoriaDto dto : relaciones) {
            Promocion promocion = promocionRepositorio.findById(dto.getPromocionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Promocion no encontrado"));

            Categoria categoria = categoriaRepositorio.findById(dto.getCategoriaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Categoria no encontrado"));

            PromocionCategoria pt = new PromocionCategoria();
            pt.setPromocion(promocion);
            pt.setCategoria(categoria);

            lista.add(pt);
        }

        return promocionCategoriaRepositorio.saveAll(lista);
    }
}