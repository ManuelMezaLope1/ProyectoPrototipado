package com.backend.Backend.tablas.tipoPromociones.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.Backend.tablas.tipoPromociones.entidad.TipoPromocion;

public interface TipoPromocionRepositorio extends JpaRepository<TipoPromocion, Long>{
    
}