package com.backend.Backend.tablas.imagenes.servicio;

import java.nio.file.*;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.backend.Backend.tablas.imagenes.dto.ImagenRespuestaDto;
import com.backend.Backend.tablas.imagenes.entidad.Imagen;
import com.backend.Backend.tablas.imagenes.repositorio.ImagenRepositorio;

import java.io.IOException;

@Service
public class ImagenServicioImpl {
    private final ImagenRepositorio repositorio;

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    public ImagenServicioImpl(ImagenRepositorio repositorio) {
        this.repositorio = repositorio;
    }

    public List<ImagenRespuestaDto> listar() {
        return repositorio.findAll().stream()
                .map(imagen -> new ImagenRespuestaDto(
                        imagen.getId(),
                        imagen.getNombre(),
                        imagen.getUrl(),
                        imagen.getTipo(),
                        imagen.getFechaRegistro()))
                .toList();
    }

    public Imagen registrar(String nombre, String tipo, MultipartFile archivo) {
        validarArchivo(archivo);

        String archivoGuardado = guardarArchivo(archivo);

        Imagen imagen = new Imagen();
        imagen.setNombre(nombre);
        imagen.setTipo(tipo);
        imagen.setUrl("/uploads/" + archivoGuardado);

        return repositorio.save(imagen);
    }

    @Transactional
    public Imagen actualizar(Long id, String nombre, String tipo, MultipartFile archivo) {
        Imagen imagen = repositorio.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Imagen no encontrada"));

        imagen.setNombre(nombre);
        imagen.setTipo(tipo);

        if (archivo != null && !archivo.isEmpty()) {
            validarArchivo(archivo);

            String urlAnterior = imagen.getUrl();
            String nuevoArchivo = guardarArchivo(archivo);

            imagen.setUrl("/uploads/" + nuevoArchivo);

            eliminarArchivoFisico(urlAnterior);
        }

        return repositorio.save(imagen);
    }

    @Transactional
    public void eliminar(Long id) {
        Imagen imagen = repositorio.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Imagen no encontrada"));

        repositorio.delete(imagen);

        eliminarArchivoFisico(imagen.getUrl());
    }

    private String guardarArchivo(MultipartFile archivo) {
        try {
            Path directorio = Paths.get(uploadDir).toAbsolutePath().normalize();

            Files.createDirectories(directorio);

            String extension = obtenerExtension(archivo.getContentType());
            String nombreArchivo = UUID.randomUUID() + extension;

            Path destino = directorio.resolve(nombreArchivo).normalize();

            if (!destino.startsWith(directorio)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Nombre de archivo inválido");
            }

            Files.copy(
                    archivo.getInputStream(),
                    destino,
                    StandardCopyOption.REPLACE_EXISTING);

            return nombreArchivo;

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Error al guardar la imagen");
        }
    }

    private void validarArchivo(MultipartFile archivo) {
        if (archivo == null || archivo.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Debes seleccionar una imagen");
        }

        String tipo = archivo.getContentType();

        if (tipo == null || !List.of(
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/webp",
                "image/gif").contains(tipo)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Formato de imagen no permitido");
        }
    }

    private String obtenerExtension(String contentType) {
        return switch (contentType) {
            case "image/jpeg" -> ".jpeg";
            case "image/jpg" -> ".jpg";
            case "image/png" -> ".png";
            case "image/webp" -> ".webp";
            case "image/gif" -> ".gif";
            default -> throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Formato no permitido");
        };
    }

    private void eliminarArchivoFisico(String url) {
        if (url == null || !url.startsWith("/uploads/")) {
            return;
        }

        try {
            Path directorio = Paths.get(uploadDir).toAbsolutePath().normalize();
            Path archivo = directorio.resolve(
                    url.substring("/uploads/".length())).normalize();

            if (archivo.startsWith(directorio)) {
                Files.deleteIfExists(archivo);
            }

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "No se pudo eliminar el archivo de imagen");
        }
    }
}