package com.backend.Backend.tablas.ventas.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.ventas.dto.PedidoDto;
import com.backend.Backend.tablas.ventas.entidad.Venta;

public interface VentaRepositorio extends JpaRepository<Venta, Long> {
    @Query(value = """
                    SELECT v.id, v.direccion, v.fecha, mp.nombre AS metodoPago, v.estado_venta AS estadoVenta, v.usuario_id AS usuarioId,
            	h.cantidad_productos AS cantidadProductos, h.total, hs.producto_id AS productoId,
                GROUP_CONCAT(DISTINCT i.id ORDER BY i.id SEPARATOR ', ') AS imagenesIds,
                GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes FROM ventas v
            JOIN metodo_pago mp ON mp.id=v.metodo_pago_id
            JOIN historiales_salida hs ON hs.venta_id=v.id
            JOIN historiales h ON h.id =hs.historial_id
            JOIN productos p ON p.id=hs.producto_id
            JOIN producto_imagen pi ON pi.producto_id = p.id
            JOIN imagenes i ON i.id = pi.imagen_id
            WHERE v.usuario_id=:usuarioId
            GROUP BY v.id
            ORDER BY v.fecha DESC
                    """, nativeQuery = true)
    List<PedidoDto> obtenerPedidos(@Param("usuarioId") Long usuarioId);
}