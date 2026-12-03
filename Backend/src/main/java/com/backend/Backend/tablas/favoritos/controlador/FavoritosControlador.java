package com.backend.Backend.tablas.favoritos.controlador;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.Backend.tablas.favoritos.dto.FavoritosDto;
import com.backend.Backend.tablas.favoritos.entidad.Favoritos;
import com.backend.Backend.tablas.favoritos.servicio.FavoritosServicioImpl;
import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;

@RestController
@RequestMapping("/api/v1/public")
public class FavoritosControlador {
    private final FavoritosServicioImpl servicio;

    public FavoritosControlador(FavoritosServicioImpl servicio){
        this.servicio=servicio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @GetMapping("/favoritos")
    public List<ProductoCompletoDto> listarTodosLosFavoritos(@RequestParam Long usuarioId) {
        return servicio.obtenerTodosLosFavoritos(usuarioId);
    }

    @GetMapping("/verificar-favorito")
    public ProductoCompletoDto verificarFavorito(@RequestParam Long usuarioId, @RequestParam Long productoId) {
        return servicio.verificarFavorito(usuarioId, productoId);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @PostMapping("/favoritos")
    public Favoritos guardarProducto(@RequestBody FavoritosDto fav) {
        return servicio.guardarFavorito(fav);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @DeleteMapping("/favoritos/{productoId}")
    public ResponseEntity<Map<String, Boolean>> eliminarPorProducto(@PathVariable Long productoId) {
        servicio.eliminarFavoritoPorProducto(productoId);
        
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminar", true);

        return ResponseEntity.ok(respuesta);
    }
}