package com.backend.Backend.tablas.imagenes.controlador;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.backend.Backend.tablas.imagenes.dto.ImagenRespuestaDto;
import com.backend.Backend.tablas.imagenes.entidad.Imagen;
import com.backend.Backend.tablas.imagenes.servicio.ImagenServicioImpl;

@RestController
@RequestMapping("/api/v1/admin/imagenes")
public class ImagenControlador {
    private final ImagenServicioImpl servicio;

    public ImagenControlador(ImagenServicioImpl servicio) {
        this.servicio = servicio;
    }

    @GetMapping
    public ResponseEntity<List<ImagenRespuestaDto>> listar() {
        return ResponseEntity.ok(servicio.listar());
    }

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<Imagen> registrar(
            @RequestParam("nombre") String nombre,
            @RequestParam("tipo") String tipo,
            @RequestParam("archivo") MultipartFile archivo) {

        return ResponseEntity.ok(
                servicio.registrar(nombre, tipo, archivo)
        );
    }

    @PutMapping(value = "/{id}", consumes = "multipart/form-data")
    public ResponseEntity<Imagen> actualizar(
            @PathVariable Long id,
            @RequestParam("nombre") String nombre,
            @RequestParam("tipo") String tipo,
            @RequestParam(value = "archivo", required = false)
            MultipartFile archivo) {

        return ResponseEntity.ok(
                servicio.actualizar(id, nombre, tipo, archivo)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        servicio.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}