package com.backend.Backend.tablas.direcciones.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.direcciones.dto.DireccionCompletaDto;
import com.backend.Backend.tablas.direcciones.dto.DireccionDto;
import com.backend.Backend.tablas.direcciones.dto.DireccionRespuestaDto;
import com.backend.Backend.tablas.direcciones.entidad.Direccion;
import com.backend.Backend.tablas.direcciones.repositorio.DireccionRepositorio;
import com.backend.Backend.tablas.distritos.entidad.Distrito;
import com.backend.Backend.tablas.distritos.repositorio.DistritoRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

@Service
public class DireccionServicioImpl implements DireccionServicio {
        private final DireccionRepositorio direccionRepositorio;
        private final DistritoRepositorio distritoRepositorio;
        private final UsuarioRepositorio usuarioRepositorio;

        public DireccionServicioImpl(DireccionRepositorio direccionRepositorio, DistritoRepositorio distritoRepositorio,
                        UsuarioRepositorio usuarioRepositorio) {
                this.direccionRepositorio = direccionRepositorio;
                this.distritoRepositorio = distritoRepositorio;
                this.usuarioRepositorio = usuarioRepositorio;
        }

        /*
         * =============================================================================
         * =====================================================================
         * = MÉTODO GET =
         * =============================================================================
         * =====================================================================
         */

        @Override
        public List<DireccionCompletaDto> obtenerTodosLasDirecciones(Long usuarioId) {
                return direccionRepositorio.obtenerDireccionCompleta(usuarioId);
        }

        @Override
        public Direccion obtenerDireccionPorId(@PathVariable Long id) {
                return direccionRepositorio.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "No existe el producto con el id: " + id));
        }

        /*
         * =============================================================================
         * =====================================================================
         * = MÉTODO POST =
         * =============================================================================
         * =====================================================================
         */

        @Override
        public DireccionRespuestaDto guardarDireccion(@RequestBody DireccionDto dto) {
                Direccion direccion = new Direccion();

                direccion.setNombre(dto.getNombre());
                direccion.setDireccion(dto.getDireccion());

                Distrito distrito = distritoRepositorio.findById(dto.getDistritoId())
                                .orElseThrow(() -> new RuntimeException("Distrito no encontrado"));
                Usuario usuario = usuarioRepositorio.findById(dto.getUsuarioId())
                                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

                direccion.setDistrito(distrito);
                direccion.setUsuario(usuario);

                Direccion guardada = direccionRepositorio.save(direccion);

                return new DireccionRespuestaDto(
                                guardada.getId(),
                                guardada.getNombre(),
                                guardada.getDireccion(),
                                guardada.getDistrito().getId(),
                                guardada.getDistrito().getNombre());
        }

        /*
         * =============================================================================
         * =====================================================================
         * = MÉTODO PUT =
         * =============================================================================
         * =====================================================================
         */

        @Override
        public DireccionRespuestaDto actualizarDireccion(Long id, DireccionDto dto) {
                Direccion direccionExistente = direccionRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe la dirección con el id: " + id));

                direccionExistente.setNombre(dto.getNombre());
                direccionExistente.setDireccion(dto.getDireccion());

                Distrito distrito = distritoRepositorio.findById(dto.getDistritoId())
                                .orElseThrow(() -> new RuntimeException("Distrito no encontrado"));

                direccionExistente.setDistrito(distrito);

                Direccion actualizada = direccionRepositorio.save(direccionExistente);

                return new DireccionRespuestaDto(
                                actualizada.getId(),
                                actualizada.getNombre(),
                                actualizada.getDireccion(),
                                actualizada.getDistrito().getId(),
                                actualizada.getDistrito().getNombre());
        }

        /*
         * =============================================================================
         * =====================================================================
         * = MÉTODO DELETE =
         * =============================================================================
         * =====================================================================
         */

        @Override
        public void eliminarDireccion(Long id) {
                Direccion direccion = direccionRepositorio.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                "No existe la dirección con el id: " + id));

                direccionRepositorio.delete(direccion);
        }
}