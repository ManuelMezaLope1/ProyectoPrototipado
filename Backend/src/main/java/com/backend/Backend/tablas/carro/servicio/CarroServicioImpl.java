package com.backend.Backend.tablas.carro.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.carro.dto.CarroCompletoDto;
import com.backend.Backend.tablas.carro.dto.CarroDto;
import com.backend.Backend.tablas.carro.dto.CarroRespuestaDto;
import com.backend.Backend.tablas.carro.entidad.Carro;
import com.backend.Backend.tablas.carro.repositorio.CarroRepositorio;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;
import com.backend.Backend.tablas.usuarios.modelo.Usuario;
import com.backend.Backend.tablas.usuarios.repositorio.UsuarioRepositorio;

@Service
public class CarroServicioImpl implements CarroServicio{
    private final CarroRepositorio carroRepositorio;
    private final UsuarioRepositorio usuarioRepositorio;
    private final ProductoRepositorio productoRepositorio;

    public CarroServicioImpl(CarroRepositorio carroRepositorio, UsuarioRepositorio usuarioRepositorio, ProductoRepositorio productoRepositorio){
        this.carroRepositorio=carroRepositorio;
        this.usuarioRepositorio=usuarioRepositorio;
        this.productoRepositorio=productoRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<CarroCompletoDto> obtenerTodosLosCarro(Long usuarioId){
        return carroRepositorio.obtenerCarroCompleto(usuarioId);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public CarroRespuestaDto guardarCarro(@RequestBody CarroDto dto) {
        Carro fav=new Carro();

        fav.setTallasSeleccionadas(dto.getTallasSeleccionadas());
        fav.setColoresSeleccionados(dto.getColoresSeleccionados());

        Usuario usuario=usuarioRepositorio.findById(dto.getUsuarioId()).orElseThrow(() -> new RuntimeException("Usuario no encontrada"));
        Producto producto=productoRepositorio.findById(dto.getProductoId()).orElseThrow(() -> new RuntimeException("Producto no encontrada"));

        fav.setUsuario(usuario);
        fav.setProducto(producto);

        Carro guardado= carroRepositorio.save(fav);

        return new CarroRespuestaDto(guardado.getId(), guardado.getColoresSeleccionados(), guardado.getTallasSeleccionadas(), guardado.getUsuario().getId(), guardado.getProducto().getId());
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarCarroPorProducto(Long productoId) {
        carroRepositorio.deleteByProductoId(productoId);;
    }
}