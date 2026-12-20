import { Link } from 'react-router-dom';
import Productos from '../../catalogo/partes/Productos';
import TituloPanel from '../variables/TituloPanel';
import { useEffect, useState } from 'react';
import type { ProductoCompleto } from '../../../../servicios/productos/interfaz/ProductoInterfaz';
import { obtenerPerfil } from '../../../../servicios/auth/UsuarioServicio';
import { obtenerFavoritos } from '../../../../servicios/favoritos/FavoritosServicio';
import { Cargando } from '../../../../componentes/extra/Cargando';

export default function CuentaFavoritos() {
  const [products, setProducts] = useState<ProductoCompleto[]>([]);
  const [usuario, setUsuario] = useState<any>(null);
  const [cargando, setCargando] = useState(true);

  const eliminarProducto = () => { }
  const editarProducto = () => { }
  const verDetalles = () => { }

  useEffect(() => {
    async function cargarDatos() {
      try {
        setCargando(true);

        const dataUsuario = await obtenerPerfil();
        setUsuario(dataUsuario);

        const dataProductos = await obtenerFavoritos(dataUsuario.id);

        setProducts(dataProductos ?? []);

        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error("Error al cargar datos:", error);
        setProducts([]);
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, []);

  return (
    <>
      {cargando ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando favoritos..." />
        </div>
      ) : (
        <div>
          <TituloPanel eyebrow="Tu selección" title="Favoritos" />
          {cargando ? (
            <div className="mt-12 py-24 text-center">
              <p className="text-sm text-sara-stone">
                Cargando productos...
              </p>
            </div>
          ) : products.length === 0 ? (
            <div className="mt-10 border border-dashed border-sara-line px-6 py-20 text-center">
              <p className="text-[14px] text-sara-stone">Aún no has guardado ningún producto.</p>
              <Link to="/catalogo" className="btn-primary mt-8">
                Explorar catálogo
              </Link>
            </div>
          ) : (
            <Productos items={products} className="mt-12 xl:grid-cols-4" isAdmin={false} eliminarProducto={eliminarProducto} editarProducto={editarProducto} verDetalles={verDetalles} />
          )}
        </div>
      )}
    </>
  );
}