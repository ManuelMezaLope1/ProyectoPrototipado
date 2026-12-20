package com.backend.Backend.tablas.productos.entidad;

import java.util.List;

import com.backend.Backend.tablas.carro.entidad.Carro;
import com.backend.Backend.tablas.categorias.entidad.Categoria;
import com.backend.Backend.tablas.colecciones.entidad.Coleccion;
import com.backend.Backend.tablas.favoritos.entidad.Favoritos;
import com.backend.Backend.tablas.intermediarias.productoImagen.entidad.ProductoImagen;
import com.backend.Backend.tablas.intermediarias.productoTalla.entidad.ProductoTalla;
import com.backend.Backend.tablas.intermediarias.promocionProducto.entidad.PromocionProducto;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="productos")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre", nullable = false, length = 300)
    private String nombre;

    @Column(name = "precio_compra", nullable = false)
    private Double precio_compra;

    @Column(name = "precio_venta", nullable = false)
    private Double precio_venta;

    @Column(name = "descripcion", nullable = false, length = 500)
    private String descripcion;

    @ManyToOne
    @JoinColumn(name="categoria_id")
    @JsonIgnoreProperties({"producto"})
    private Categoria categoria;

    @Column(name="cantidad")
    private Integer cantidad;

    @ManyToOne
    @JoinColumn(name="coleccion_id")
    @JsonIgnoreProperties({"producto"})
    private Coleccion coleccion;

    @Column(name = "material", nullable = false, length = 500)
    private String material;

    @OneToMany(mappedBy = "producto")
    @JsonIgnoreProperties({ "producto" })
    private List<ProductoTalla> productoTalla;

    @OneToMany(mappedBy = "producto")
    @JsonIgnoreProperties({ "producto" })
    private List<ProductoImagen> productoImagen;

    @OneToMany(mappedBy = "producto")
    @JsonIgnoreProperties({ "producto" })
    private List<PromocionProducto> promocionProducto;

    @OneToMany(mappedBy = "producto")
    @JsonIgnoreProperties({ "producto" })
    private List<Favoritos> favoritoProductoUsuario;

    @OneToMany(mappedBy = "producto")
    @JsonIgnoreProperties({ "producto" })
    private List<Carro> carroProductoUsuario;

    public Producto(){}

    public Producto(Long id, String nombre, Double precio_compra, Double precio_venta, String descripcion,
            Categoria categoria, Integer cantidad, Coleccion coleccion, String material,
            List<ProductoTalla> productoTalla, List<ProductoImagen> productoImagen,
            List<PromocionProducto> promocionProducto, List<Favoritos> favoritoProductoUsuario,
            List<Carro> carroProductoUsuario) {
        this.id = id;
        this.nombre = nombre;
        this.precio_compra = precio_compra;
        this.precio_venta = precio_venta;
        this.descripcion = descripcion;
        this.categoria = categoria;
        this.cantidad = cantidad;
        this.coleccion = coleccion;
        this.material = material;
        this.productoTalla = productoTalla;
        this.productoImagen = productoImagen;
        this.promocionProducto = promocionProducto;
        this.favoritoProductoUsuario = favoritoProductoUsuario;
        this.carroProductoUsuario = carroProductoUsuario;
    }

    public Producto(String nombre, Double precio_compra, Double precio_venta, String descripcion, Categoria categoria,
            Integer cantidad, Coleccion coleccion, String material, List<ProductoTalla> productoTalla,
            List<ProductoImagen> productoImagen, List<PromocionProducto> promocionProducto,
            List<Favoritos> favoritoProductoUsuario, List<Carro> carroProductoUsuario) {
        this.nombre = nombre;
        this.precio_compra = precio_compra;
        this.precio_venta = precio_venta;
        this.descripcion = descripcion;
        this.categoria = categoria;
        this.cantidad = cantidad;
        this.coleccion = coleccion;
        this.material = material;
        this.productoTalla = productoTalla;
        this.productoImagen = productoImagen;
        this.promocionProducto = promocionProducto;
        this.favoritoProductoUsuario = favoritoProductoUsuario;
        this.carroProductoUsuario = carroProductoUsuario;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Double getPrecio_compra() {
        return precio_compra;
    }

    public void setPrecio_compra(Double precio_compra) {
        this.precio_compra = precio_compra;
    }

    public Double getPrecio_venta() {
        return precio_venta;
    }

    public void setPrecio_venta(Double precio_venta) {
        this.precio_venta = precio_venta;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public Coleccion getColeccion() {
        return coleccion;
    }

    public void setColeccion(Coleccion coleccion) {
        this.coleccion = coleccion;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public List<ProductoTalla> getProductoTalla() {
        return productoTalla;
    }

    public void setProductoTalla(List<ProductoTalla> productoTalla) {
        this.productoTalla = productoTalla;
    }

    public List<ProductoImagen> getProductoImagen() {
        return productoImagen;
    }

    public void setProductoImagen(List<ProductoImagen> productoImagen) {
        this.productoImagen = productoImagen;
    }

    public List<PromocionProducto> getPromocionProducto() {
        return promocionProducto;
    }

    public void setPromocionProducto(List<PromocionProducto> promocionProducto) {
        this.promocionProducto = promocionProducto;
    }

    public List<Favoritos> getFavoritoProductoUsuario() {
        return favoritoProductoUsuario;
    }

    public void setFavoritoProductoUsuario(List<Favoritos> favoritoProductoUsuario) {
        this.favoritoProductoUsuario = favoritoProductoUsuario;
    }

    public List<Carro> getCarroProductoUsuario() {
        return carroProductoUsuario;
    }

    public void setCarroProductoUsuario(List<Carro> carroProductoUsuario) {
        this.carroProductoUsuario = carroProductoUsuario;
    }
}