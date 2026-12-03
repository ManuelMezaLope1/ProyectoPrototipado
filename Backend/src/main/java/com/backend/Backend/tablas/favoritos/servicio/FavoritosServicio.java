package com.backend.Backend.tablas.favoritos.servicio;

import java.util.List;

import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.favoritos.dto.FavoritosDto;
import com.backend.Backend.tablas.favoritos.entidad.Favoritos;
import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;

public interface FavoritosServicio {
    List<ProductoCompletoDto> obtenerTodosLosFavoritos(Long productoId);
    ProductoCompletoDto verificarFavorito(Long usuarioId, Long productoId);
    Favoritos guardarFavorito(@RequestBody FavoritosDto dto);
    void eliminarFavoritoPorProducto(Long id);
}