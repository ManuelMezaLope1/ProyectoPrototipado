package com.backend.Backend.tablas.carro.servicio;

import java.util.List;

import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.tablas.carro.dto.CarroCompletoDto;
import com.backend.Backend.tablas.carro.dto.CarroDto;
import com.backend.Backend.tablas.carro.dto.CarroRespuestaDto;

public interface CarroServicio {
    List<CarroCompletoDto> obtenerTodosLosCarro(Long productoId);
    CarroRespuestaDto guardarCarro(@RequestBody CarroDto dto);
    void eliminarCarroPorProducto(Long id);   
}