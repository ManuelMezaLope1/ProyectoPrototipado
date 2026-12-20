package com.backend.Backend.tablas.historiales.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.historiales.dto.DetallesHistorialEntradaDto;
import com.backend.Backend.tablas.historiales.dto.DetallesProductosDto;
import com.backend.Backend.tablas.historiales.dto.PrincipalHistorialDto;
import com.backend.Backend.tablas.historiales.dto.ProductoCategoriaDto;
import com.backend.Backend.tablas.historiales.entidad.HistorialEntrada;

public interface HistorialEntradaRepositorio extends JpaRepository<HistorialEntrada, Long> {
    @Query(value = """
                    SELECT p.id AS productoId, p.nombre, c.id AS categoriaId, c.nombre AS categoria FROM productos p
                    JOIN categorias c ON c.id=p.categoria_id
                    WHERE c.id=:categoriaId
                    GROUP BY p.id, p.nombre, c.nombre;
            """, nativeQuery = true)
    List<ProductoCategoriaDto> obtenerProductoPorCategoria(@Param("categoriaId") Long categoriaId);

    @Query(value = """
                    SELECT p.id AS productoId, p.nombre, GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes,
                    p.precio_compra AS precioCompra, p.cantidad AS cantidadActual FROM productos p
                    LEFT JOIN producto_imagen pi ON pi.producto_id = p.id
                    LEFT JOIN imagenes i ON i.id = pi.imagen_id
                    WHERE p.id=:productoId
                    GROUP BY p.id, p.nombre, p.precio_compra;
            """, nativeQuery = true)
    List<DetallesProductosDto> obtenerDetallesProducto(@Param("productoId") Long productoId);

    @Query(value = """
                    SELECT h.id, h.fecha, h.cantidad_productos AS cantidadProductos, SUM(he.cantidad) AS cantidadUnidades, h.total FROM historiales h
                    JOIN historiales_entrada he ON he.historial_id=h.id
                    GROUP BY h.id, h.fecha, h.cantidad_productos, h.total
                    ORDER BY h.fecha DESC;
            """, nativeQuery = true)
    List<PrincipalHistorialDto> obtenerPrincipalHistorialEntrada();

    @Query(value = """
                    SELECT h.id, p.nombre, c.nombre AS categoria, he.cantidad, he.total,
            	GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes FROM historiales_entrada he
            JOIN historiales h ON h.id=he.historial_id
            JOIN productos p ON p.id=he.producto_id
            JOIN categorias c ON c.id=p.categoria_id
            JOIN producto_imagen pi ON pi.producto_id = p.id
            JOIN imagenes i ON i.id = pi.imagen_id
            WHERE he.historial_id=:historialId
            GROUP BY he.producto_id, p.nombre, c.nombre, he.cantidad, he.total;
                    """, nativeQuery = true)
    List<DetallesHistorialEntradaDto> obtenerDetallesHistorialEntrada(@Param("historialId") Long historialId);
}