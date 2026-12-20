package com.backend.Backend.tablas.historiales.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.historiales.dto.DetallesHistorialSalidaDto;
import com.backend.Backend.tablas.historiales.dto.PrincipalHistorialDto;
import com.backend.Backend.tablas.historiales.entidad.HistorialSalida;

public interface HistorialSalidaRepositorio extends JpaRepository<HistorialSalida, Long> {
    @Query(value = """
                    SELECT h.id, h.fecha, h.cantidad_productos AS cantidadProductos, SUM(hs.cantidad) AS cantidadUnidades, h.total FROM historiales h
                    JOIN historiales_salida hs ON hs.historial_id=h.id
                    GROUP BY h.id, h.fecha, h.cantidad_productos, h.total
                    ORDER BY h.fecha DESC;
            """, nativeQuery = true)
    List<PrincipalHistorialDto> obtenerPrincipalHistorialSalida();

    @Query(value = """
                    SELECT h.id, p.nombre, c.nombre AS categoria, hs.cantidad, hs.total, mp.nombre AS metodoPago, v.direccion,
                            CONCAT(u.nombre, ' ', u.apellido) AS usuario , u.username, v.estado_venta AS estadoVenta,
                        	GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes FROM historiales_salida hs
                        JOIN historiales h ON h.id=hs.historial_id
                        JOIN ventas v ON v.id=hs.venta_id
                        JOIN productos p ON p.id=hs.producto_id
                        JOIN categorias c ON c.id=p.categoria_id
                        JOIN producto_imagen pi ON pi.producto_id = p.id
                        JOIN imagenes i ON i.id = pi.imagen_id
                        JOIN metodo_pago mp ON mp.id = v.metodo_pago_id
                        JOIN usuarios u ON u.id=v.usuario_id
                        WHERE hs.historial_id=:historialId
                        GROUP BY h.id, hs.producto_id, p.nombre, c.nombre, hs.cantidad, hs.total, mp.nombre, v.direccion, u.nombre, u.apellido, v.estado_venta, u.username;
                    """, nativeQuery = true)
    List<DetallesHistorialSalidaDto> obtenerDetallesHistorialSalida(@Param("historialId") Long historialId);
}