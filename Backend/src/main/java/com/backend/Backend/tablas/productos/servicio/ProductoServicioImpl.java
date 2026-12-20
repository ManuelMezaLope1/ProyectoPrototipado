package com.backend.Backend.tablas.productos.servicio;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.backend.Backend.excepcion.ResourceNotFoundException;
import com.backend.Backend.tablas.categorias.entidad.Categoria;
import com.backend.Backend.tablas.categorias.repositorio.CategoriaRepositorio;
import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.colecciones.repositorio.ColeccionRepositorio;
import com.backend.Backend.tablas.productos.dto.CantidadDto;
import com.backend.Backend.tablas.productos.dto.ProductoCompletoDto;
import com.backend.Backend.tablas.productos.dto.ProductoDto;
import com.backend.Backend.tablas.productos.entidad.Producto;
import com.backend.Backend.tablas.productos.repositorio.ProductoRepositorio;

@Service
public class ProductoServicioImpl implements ProductoServicio{
    private final ProductoRepositorio productoRepositorio;
    private final CategoriaRepositorio categoriaRepositorio;
    private final ColeccionRepositorio coleccionRepositorio;

    public ProductoServicioImpl(ProductoRepositorio productoRepositorio, CategoriaRepositorio categoriaRepositorio, ColeccionRepositorio coleccionRepositorio){
        this.productoRepositorio=productoRepositorio;
        this.categoriaRepositorio=categoriaRepositorio;
        this.coleccionRepositorio=coleccionRepositorio;
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO GET                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public List<ProductoCompletoDto> obtenerTodosLosProductos(){
        return productoRepositorio.obtenerTodosLosProductos();
    }

    @Override
    public Producto obtenerProductoPorId(@PathVariable Long id) {
        return productoRepositorio.findById(id).orElseThrow(() ->new ResourceNotFoundException("No existe el producto con el id: " + id));
    }

    @Override
    public ProductoCompletoDto obtenerProductoCompletoPorId(@PathVariable Long id) {
        return productoRepositorio.obtenerProductoCompletoPorId(id);
    }

    @Override
    public List<ProductoCompletoDto> obtenerProductosFiltrados(List<String> categorias, List<String> tallas, List<String> colores, Double precioVentaInicial, Double precioVentaFinal){
        return productoRepositorio.obtenerProductosFiltrados(categorias, tallas, colores, precioVentaInicial, precioVentaFinal);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO POST                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public Producto guardarProducto(@RequestBody ProductoDto dto) {
        Producto producto=new Producto();

        producto.setNombre(dto.getNombre());
        producto.setDescripcion(dto.getDescripcion());
        producto.setMaterial(dto.getMaterial());
        producto.setPrecio_compra(dto.getPrecio_compra());
        producto.setPrecio_venta(dto.getPrecio_venta());
        producto.setCantidad(0);

        Categoria categoria=categoriaRepositorio.findById(dto.getCategoriaId()).orElseThrow(() -> new RuntimeException("Categoria no encontrada"));
        Coleccion coleccion=coleccionRepositorio.findById(dto.getColeccionId()).orElseThrow(() -> new RuntimeException("Coleccion no encontrada"));

        producto.setCategoria(categoria);
        producto.setColeccion(coleccion);

        return productoRepositorio.save(producto);
    }

    /*
    ==================================================================================================================================================
    =                                                                 MÉTODO PUT                                                                     =
    ==================================================================================================================================================
    */

    @Override
    public Producto actualizarProducto(Long id, ProductoDto detallesProducto) {
        Producto productoExistente = productoRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe el producto con el id: " + id));

        productoExistente.setNombre(detallesProducto.getNombre());
        productoExistente.setDescripcion(detallesProducto.getDescripcion());
        productoExistente.setPrecio_compra(detallesProducto.getPrecio_compra());
        productoExistente.setPrecio_venta(detallesProducto.getPrecio_venta());
        productoExistente.setMaterial(detallesProducto.getMaterial());
        productoExistente.setCantidad(detallesProducto.getCantidad());

        Categoria categoria=categoriaRepositorio.findById(detallesProducto.getCategoriaId()).orElseThrow(() -> new RuntimeException("Categoria no encontrada"));
        Coleccion coleccion=coleccionRepositorio.findById(detallesProducto.getColeccionId()).orElseThrow(() -> new RuntimeException("Coleccion no encontrada"));

        productoExistente.setCategoria(categoria);
        productoExistente.setColeccion(coleccion);

        return productoRepositorio.save(productoExistente);
    }

    @Override
    public Producto actualizarCantidadProducto(Long id, CantidadDto detallesProducto) {
        Producto productoExistente = productoRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe el producto con el id: " + id));

        productoExistente.setCantidad(detallesProducto.getCantidad());

        return productoRepositorio.save(productoExistente);
    }

    /*
    ==================================================================================================================================================
    =                                                               MÉTODO DELETE                                                                    =
    ==================================================================================================================================================
    */

    @Override
    public void eliminarProducto(Long id) {
        Producto producto = productoRepositorio.findById(id).orElseThrow(() -> new ResourceNotFoundException("No existe el producto con el id: " + id));

        productoRepositorio.delete(producto);
    }
}