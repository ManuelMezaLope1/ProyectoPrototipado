package com.backend.Backend.tablas.ventas.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.ventas.entidad.Venta;

public interface VentaRepositorio extends JpaRepository<Venta, Long> {
    
}