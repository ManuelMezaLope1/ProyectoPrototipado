package com.backend.Backend.tablas.promociones.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.backend.Backend.tablas.promociones.dto.DetallesPromocionDto;
import com.backend.Backend.tablas.promociones.entidad.Promocion;

public interface PromocionRepositorio extends JpaRepository<Promocion, Long> {
    @Query(value = """
            SELECT p.id, p.nombre, tp.nombre AS tipoPromocion, p.descuento, p.fecha_inicio AS fechaInicio, p.fecha_fin AS fechaFin,
            p.estado_promocion AS estadoPromocion FROM promociones p
            JOIN tipo_promociones tp ON tp.id=p.tipo_promocion_id
                    """, nativeQuery = true)
    List<DetallesPromocionDto> obtenerTodasLasPromociones();
}