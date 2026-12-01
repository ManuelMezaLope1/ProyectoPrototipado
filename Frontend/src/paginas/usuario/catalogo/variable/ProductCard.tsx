import { Link } from "react-router";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { ProductoCompleto } from "../../../../servicios/productos/interfaz/ProductoInterfaz";

interface ProductCardProps {
  product: any;
  isAdmin?: any;
  eliminarProducto: (id: number) => void;
  editarProducto: (producto: ProductoCompleto) => void;
  verDetalles: (producto: ProductoCompleto) => void;
}

export default function ProductCard({ product, isAdmin = false, eliminarProducto, editarProducto, verDetalles }: ProductCardProps) {
  const primeraImagen = product.imagenes?.split(", ")[0];

  return (
    <>
      <article className="group relative bg-white transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.07)]">
        <Link to={`/catalogo/producto/${product.id}`} className="block">
          <div className="aspect-[4/5] overflow-hidden bg-sara-sand">
            <img src={primeraImagen?.startsWith("http") ? primeraImagen : `${import.meta.env.VITE_API_URL}${primeraImagen}`} alt={product.nombre} className=""/>
          </div>

          <div className="px-4 pb-6 pt-5 min-h-30">
            <p className="text-[10px] uppercase tracking-[0.16em] text-sara-brown">
              {product.categoria} - {product.coleccion}
            </p>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="text-[20px] leading-tight">{product.nombre}</h3>

              <span className="shrink-0 text-right text-[13px]">
                S/. {product.precioVenta}
              </span>
            </div>
            <br />
            <p className="text-[10px] uppercase tracking-[0.16em] text-sara-brown">
              {product.descripcion}
            </p>
          </div>
        </Link>

        {isAdmin && (
          <div className="flex items-center justify-center gap-2 border-t border-sara-line pt-4">
            <button onClick={() => verDetalles(product)} className="flex btns-flex-detalles" title="Ver detalles">
              <Eye size={17} />
            </button>

            <button onClick={() => editarProducto(product)} className="flex btns-flex-editar" title="Editar productos">
              <Pencil size={17} />
            </button>

            <button onClick={() => eliminarProducto(product.id)} className="flex btns-flex-eliminar" title="Eliminar productos">
              <Trash2 size={17} />
            </button>
          </div>
        )}
      </article>
    </>
  );
}