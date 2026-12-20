package com.backend.Backend.tablas.productos.repositorio;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;
import com.backend.Backend.tablas.productos.entidad.Producto;

public interface ProductoRepositorio extends JpaRepository<Producto, Long> {
    @Query(value = """
                                SELECT p.id, p.nombre, c.id AS categoriaId, c.nombre AS categoria, p.cantidad, p.descripcion, p.precio_compra,
            	p.precio_venta, co.id AS coleccionId, co.titulo AS coleccion, p.material,
                GROUP_CONCAT(DISTINCT t.id ORDER BY t.id SEPARATOR ', ') AS tallasIds,
                GROUP_CONCAT(DISTINCT t.talla ORDER BY t.id SEPARATOR ', ') AS tallas,
                GROUP_CONCAT(DISTINCT i.id ORDER BY i.id SEPARATOR ', ') AS imagenesIds,
                GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes,
                GROUP_CONCAT(DISTINCT col.id ORDER BY col.id SEPARATOR ', ') AS coloresIds,
                GROUP_CONCAT(DISTINCT col.nombre ORDER BY col.id SEPARATOR ', ') AS colores,
                GROUP_CONCAT(DISTINCT col.hex ORDER BY col.id SEPARATOR ', ') AS hexs,
                MIN(precio_venta) as precioMinimo, MAX(precio_venta) AS precioMaximo FROM productos p
            LEFT JOIN categorias c ON c.id = p.categoria_id
            LEFT JOIN colecciones co ON co.id = p.coleccion_id
            LEFT JOIN producto_talla pt ON pt.producto_id = p.id
            LEFT JOIN tallas t ON t.id = pt.talla_id
            LEFT JOIN producto_imagen pi ON pi.producto_id = p.id
            LEFT JOIN imagenes i ON i.id = pi.imagen_id
            LEFT JOIN producto_color po ON po.producto_id = p.id
            LEFT JOIN colores col ON col.id = po.color_id
            GROUP BY p.id, p.nombre, c.nombre, p.cantidad, p.descripcion, p.precio_compra, p.precio_venta, co.titulo, p.material;
                                """, nativeQuery = true)
    List<ProductoCompletoDto> obtenerTodosLosProductos();

    @Query(value = """
                                SELECT p.id, p.nombre, c.id AS categoriaId, c.nombre AS categoria, p.cantidad, p.descripcion, p.precio_compra,
            	p.precio_venta, co.id AS coleccionId, co.titulo AS coleccion, p.material,
                GROUP_CONCAT(DISTINCT t.id ORDER BY t.id SEPARATOR ', ') AS tallasIds,
                GROUP_CONCAT(DISTINCT t.talla ORDER BY t.id SEPARATOR ', ') AS tallas,
                GROUP_CONCAT(DISTINCT i.id ORDER BY i.id SEPARATOR ', ') AS imagenesIds,
                GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes,
                GROUP_CONCAT(DISTINCT col.id ORDER BY col.id SEPARATOR ', ') AS coloresIds,
                GROUP_CONCAT(DISTINCT col.nombre ORDER BY col.id SEPARATOR ', ') AS colores,
                GROUP_CONCAT(DISTINCT col.hex ORDER BY col.id SEPARATOR ', ') AS hexs,
                MIN(precio_venta) as precioMinimo, MAX(precio_venta) AS precioMaximo FROM productos p
            LEFT JOIN categorias c ON c.id = p.categoria_id
            LEFT JOIN colecciones co ON co.id = p.coleccion_id
            LEFT JOIN producto_talla pt ON pt.producto_id = p.id
            LEFT JOIN tallas t ON t.id = pt.talla_id
            LEFT JOIN producto_imagen pi ON pi.producto_id = p.id
            LEFT JOIN imagenes i ON i.id = pi.imagen_id
            LEFT JOIN producto_color po ON po.producto_id = p.id
            LEFT JOIN colores col ON col.id = po.color_id
            WHERE p.id=:id
            GROUP BY p.id, p.nombre, c.nombre, p.cantidad, p.descripcion, p.precio_compra, p.precio_venta, co.titulo, p.material;
                                """, nativeQuery = true)
    ProductoCompletoDto obtenerProductoCompletoPorId(@Param("id") Long id);

    @Query(value="""
        SELECT p.id, p.nombre, c.id AS categoriaId, c.nombre AS categoria, p.cantidad, p.descripcion, p.precio_compra,
            	p.precio_venta, co.id AS coleccionId, co.titulo AS coleccion, p.material,
                GROUP_CONCAT(DISTINCT t.id ORDER BY t.id SEPARATOR ', ') AS tallasIds,
                GROUP_CONCAT(DISTINCT t.talla ORDER BY t.id SEPARATOR ', ') AS tallas,
                GROUP_CONCAT(DISTINCT i.id ORDER BY i.id SEPARATOR ', ') AS imagenesIds,
                GROUP_CONCAT(DISTINCT i.url ORDER BY i.id SEPARATOR ', ') AS imagenes,
                GROUP_CONCAT(DISTINCT col.id ORDER BY col.id SEPARATOR ', ') AS coloresIds,
                GROUP_CONCAT(DISTINCT col.nombre ORDER BY col.id SEPARATOR ', ') AS colores,
                GROUP_CONCAT(DISTINCT col.hex ORDER BY col.id SEPARATOR ', ') AS hexs,
                MIN(precio_venta) as precioMinimo, MAX(precio_venta) AS precioMaximo FROM productos p
            LEFT JOIN categorias c ON c.id = p.categoria_id
            LEFT JOIN colecciones co ON co.id = p.coleccion_id
            LEFT JOIN producto_talla pt ON pt.producto_id = p.id
            LEFT JOIN tallas t ON t.id = pt.talla_id
            LEFT JOIN producto_imagen pi ON pi.producto_id = p.id
            LEFT JOIN imagenes i ON i.id = pi.imagen_id
            LEFT JOIN producto_color po ON po.producto_id = p.id
            LEFT JOIN colores col ON col.id = po.color_id
            WHERE c.nombre IN :categorias OR t.talla IN :tallas OR c.nombre IN :colores OR p.precio_venta BETWEEN :precioVentaInicial AND :precioVentaFinal
            GROUP BY p.id, p.nombre, c.nombre, p.cantidad, p.descripcion, p.precio_compra, p.precio_venta, co.titulo, p.material;
        """, nativeQuery=true)
    List<ProductoCompletoDto> obtenerProductosFiltrados(@Param("categorias") List<String> categorias, @Param("tallas") List<String> tallas, @Param("colores") List<String> colores, @Param("precioVentaInicial") Double precioVentaInicial, @Param("precioVentaFinal") Double precioVentaFinal);
}