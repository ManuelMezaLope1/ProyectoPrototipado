package com.backend.Backend.tablas.metodoPago.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.metodoPago.entidad.MetodoPago;

public interface MetodoPagoRepositorio extends JpaRepository<MetodoPago, Long>{
    
}