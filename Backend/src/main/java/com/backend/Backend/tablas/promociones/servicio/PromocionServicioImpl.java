package com.backend.Backend.tablas.promociones.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.promociones.dto.DetallesPromocionDto;
import com.backend.Backend.tablas.promociones.dto.EstadoDto;
import com.backend.Backend.tablas.promociones.dto.PromocionDto;
import com.backend.Backend.tablas.promociones.entidad.Promocion;
import com.backend.Backend.tablas.promociones.repositorio.PromocionRepositorio;
import com.backend.Backend.tablas.tipoPromociones.entidad.TipoPromocion;
import com.backend.Backend.tablas.tipoPromociones.repositorio.TipoPromocionRepositorio;

@Service
public class PromocionServicioImpl implements PromocionServicio{
    private final PromocionRepositorio promocionRepositorio;
    private final TipoPromocionRepositorio tipoPromocionRepositorio;

    public PromocionServicioImpl(PromocionRepositorio promocionRepositorio, TipoPromocionRepositorio tipoPromocionRepositorio){
        this.promocionRepositorio=promocionRepositorio;
        this.tipoPromocionRepositorio=tipoPromocionRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<DetallesPromocionDto> obtenerTodasLasPromociones(){
        return promocionRepositorio.obtenerTodasLasPromociones();
    }

    @Override
    public Promocion obtenerPromocionPorId(@PathVariable Long id) {
        return promocionRepositorio.findById(id).orElseThrow(() ->new ResourceNotFoundException("No existe la promoción con el id: " + id));
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Promocion guardarPromocion(@RequestBody PromocionDto dto) {
        Promocion promocion=new Promocion();

        promocion.setNombre(dto.getNombre());
        promocion.setDescuento(dto.getDescuento());
        promocion.setFechaInicio(dto.getFechaInicio());
        promocion.setFechaFin(dto.getFechaFin());
        promocion.setEstadoPromocion("En Espera");

        TipoPromocion tipoPromocion=tipoPromocionRepositorio.findById(dto.getTipoPromocionId()).orElseThrow(() -> new RuntimeException("Tipo de Promoción no encontrada"));

        promocion.setTipoPromociones(tipoPromocion);

        return promocionRepositorio.save(promocion);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public Promocion actualizarPromocion(Long id, PromocionDto detallesPromocion) {
        Promocion promocionExistente = promocionRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe el producto con el id: " + id));

        promocionExistente.setNombre(detallesPromocion.getNombre());
        promocionExistente.setDescuento(detallesPromocion.getDescuento());
        promocionExistente.setFechaInicio(detallesPromocion.getFechaInicio());
        promocionExistente.setFechaFin(detallesPromocion.getFechaFin());
        promocionExistente.setEstadoPromocion(detallesPromocion.getEstadoPromocion());

        TipoPromocion tipoPromocion=tipoPromocionRepositorio.findById(detallesPromocion.getTipoPromocionId()).orElseThrow(() -> new RuntimeException("Tipo de Promoción no encontrada"));

        promocionExistente.setTipoPromociones(tipoPromocion);

        return promocionRepositorio.save(promocionExistente);
    }

    @Override
    public Promocion actualizarEstadoPromocion(Long id, EstadoDto detallesPromocion) {
        Promocion promocionExistente = promocionRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe el producto con el id: " + id));

        promocionExistente.setEstadoPromocion(detallesPromocion.getEstadoPromocion());

        return promocionRepositorio.save(promocionExistente);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarPromocion(Long id) {
        Promocion promocion= promocionRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la promocion con el id: " + id));

        promocionRepositorio.delete(promocion);
    }
}