package com.backend.Backend.tablas.favoritos.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.favoritos.dto.FavoritosDto;
import com.backend.Backend.tablas.favoritos.entidad.Favoritos;
import com.backend.Backend.tablas.favoritos.repositorio.FavoritosRepositorio;
import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

@Service
public class FavoritosServicioImpl implements FavoritosServicio{
    private final FavoritosRepositorio favoritoRepositorio;
    private final UsuarioRepositorio usuarioRepositorio;
    private final ProductoRepositorio productoRepositorio;

    public FavoritosServicioImpl(FavoritosRepositorio favoritoRepositorio, UsuarioRepositorio usuarioRepositorio, ProductoRepositorio productoRepositorio){
        this.favoritoRepositorio=favoritoRepositorio;
        this.usuarioRepositorio=usuarioRepositorio;
        this.productoRepositorio=productoRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<ProductoCompletoDto> obtenerTodosLosFavoritos(Long usuarioId){
        return favoritoRepositorio.obtenerFavoritoCompleto(usuarioId);
    }

    @Override
    public ProductoCompletoDto verificarFavorito(Long usuarioId, Long productoId){
        return favoritoRepositorio.verificarFavorito(usuarioId, productoId);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Favoritos guardarFavorito(@RequestBody FavoritosDto dto) {
        Favoritos fav=new Favoritos();

        Usuario usuario=usuarioRepositorio.findById(dto.getUsuarioId()).orElseThrow(() -> new RuntimeException("Usuario no encontrada"));
        Producto producto=productoRepositorio.findById(dto.getProductoId()).orElseThrow(() -> new RuntimeException("Producto no encontrada"));

        fav.setUsuario(usuario);
        fav.setProducto(producto);

        return favoritoRepositorio.save(fav);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarFavoritoPorProducto(Long productoId) {
        favoritoRepositorio.deleteByProductoId(productoId);;
    }
}