package com.backend.Backend.tablas.colecciones.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.colecciones.dto.ColeccionDto;
import com.backend.Backend.tablas.colecciones.dto.ColeccionRespuestaDto;
import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.colecciones.repositorio.ColeccionRepositorio;
import com.backend.Backend.tablas.imagenes.dto.ImagenRespuestaDto;
import com.backend.Backend.tablas.imagenes.entidad.Imagen;
import com.backend.Backend.tablas.imagenes.repositorio.ImagenRepositorio;

@Service
public class ColeccionServicioImpl implements ColeccionServicio {
    private final ColeccionRepositorio coleccionRepositorio;
    private final ImagenRepositorio imagenRepositorio;

    public ColeccionServicioImpl(ColeccionRepositorio coleccionRepositorio, ImagenRepositorio imagenRepositorio) {
        this.coleccionRepositorio = coleccionRepositorio;
        this.imagenRepositorio = imagenRepositorio;
    }

    /*
     * =============================================================================
     * =====================================================================
     * = MÉTODO GET =
     * =============================================================================
     * =====================================================================
     */

    @Override
    public List<ColeccionRespuestaDto> listarTodasLasColecciones() {
        return coleccionRepositorio.findAll().stream()
                .map(coleccion -> new ColeccionRespuestaDto(
                        coleccion.getId(),
                        coleccion.getTitulo(),
                        coleccion.getDescripcion(),
                        coleccion.getPrincipal(),
                        coleccion.getImagen() != null
                                ? new ImagenRespuestaDto(
                                        coleccion.getImagen().getId(),
                                        coleccion.getImagen().getNombre(),
                                        coleccion.getImagen().getUrl(),
                                        coleccion.getImagen().getTipo(),
                                        coleccion.getImagen().getFechaRegistro())
                                : null))
                .toList();
    }

    @Override
    public Coleccion obtenerColeccionPorId(@PathVariable Long id) {
        return coleccionRepositorio.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No existe la coleccion con el id: " + id));
    }

    /*
     * =============================================================================
     * =====================================================================
     * = MÉTODO POST =
     * =============================================================================
     * =====================================================================
     */

    @Override
    public Coleccion guardarColeccion(@RequestBody ColeccionDto dto) {
        Coleccion coleccion = new Coleccion();

        coleccion.setTitulo(dto.getTitulo());
        coleccion.setDescripcion(dto.getDescripcion());
        coleccion.setPrincipal(dto.getPrincipal());

        Imagen imagen = imagenRepositorio.findById(dto.getImagenId())
                .orElseThrow(() -> new RuntimeException("Imagen no encontrada"));

        coleccion.setImagen(imagen);
        return coleccionRepositorio.save(coleccion);
    }

    /*
     * =============================================================================
     * =====================================================================
     * = MÉTODO PUT =
     * =============================================================================
     * =====================================================================
     */

    @Override
    public Coleccion actualizarColeccion(Long id, ColeccionDto detallesColeccion) {
        Coleccion coleccionExistente = coleccionRepositorio.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No existe la coleccion con el id: " + id));

        coleccionExistente.setTitulo(detallesColeccion.getTitulo());
        coleccionExistente.setDescripcion(detallesColeccion.getDescripcion());
        coleccionExistente.setPrincipal(detallesColeccion.getPrincipal());

        Imagen imagen = imagenRepositorio.findById(detallesColeccion.getImagenId())
                .orElseThrow(() -> new RuntimeException("Imagen no encontrada"));

        coleccionExistente.setImagen(imagen);

        return coleccionRepositorio.save(coleccionExistente);
    }

    /*
     * =============================================================================
     * =====================================================================
     * = MÉTODO DELETE =
     * =============================================================================
     * =====================================================================
     */

    @Override
    public void eliminarColeccion(Long id) {
        Coleccion coleccion = coleccionRepositorio.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No existe la coleccion con el id: " + id));

        coleccionRepositorio.delete(coleccion);
    }
}