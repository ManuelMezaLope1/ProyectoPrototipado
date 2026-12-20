import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TituloPanel from '../variables/TituloPanel';
import { ORDER_FILTERS } from '../../../../data/DatosCuenta';
import { formatDate } from '../../../../data/Format';
import OrderStatusBadge from '../variables/OrderStatusBadge';
import { formatPrice } from '../../catalogo/variable/ProductVariable';
import type { PedidoInterfaz } from '../../../../servicios/historiales/interfaz/HistorialInterfaz';
import { obtenerPerfil } from '../../../../servicios/auth/UsuarioServicio';
import { obtenerPedidos } from '../../../../servicios/historiales/HistorialServicio';
import { Cargando } from '../../../../componentes/extra/Cargando';

export default function Pedidos() {
    const [pedidos, setPedidos] = useState<PedidoInterfaz[]>([]);
    const [usuario, setUsuario] = useState<any>(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        async function cargarDatos() {
            try {
                setCargando(true);

                const dataUsuario = await obtenerPerfil();
                setUsuario(dataUsuario);

                const dataProductos = await obtenerPedidos(dataUsuario.id);
                setPedidos(dataProductos ?? []);

                await new Promise(resolve => setTimeout(resolve, 150));
                await new Promise(resolve => setTimeout(resolve, 1500));
            } catch (error) {
                console.error("Error al cargar datos:", error);
                setPedidos([]);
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
                    <Cargando mensaje="Cargando pedidos..." />
                </div>
            ) : (
                <>
                    <div>
                        <TituloPanel eyebrow="Historial" title="Mis pedidos" />

                        {pedidos.length === 0 ? (
                            <div className="mt-10 border border-dashed border-sara-line px-6 py-20 text-center">
                                <p className="text-[14px] text-sara-stone">Todavía no tienes pedidos.</p>
                                <Link to="/catalogo" className="btn-primary mt-8">
                                    Explorar catálogo
                                </Link>
                            </div>
                        ) : (
                            <>
                                <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar pedidos">
                                    {ORDER_FILTERS.map((f) => (
                                        <button key={f.id} type="button" role="tab" className={`border px-5 py-2.5 text-[12px] transition-colors`}>
                                            {f.label}
                                        </button>
                                    ))}
                                </div>

                                {pedidos.length === 0 ? (
                                    <p className="mt-10 text-[13px] text-sara-stone">No hay pedidos en esta categoría.</p>
                                ) : (
                                    <ul className="mt-8 space-y-5">
                                        {pedidos.map((order, index) => {
                                            index = index + 1;
                                            return (
                                                <li key={order?.id} className="w-full">
                                                    <button type="button" className="block w-full border border-sara-line bg-white px-6 py-6 text-left transition-colors duration-200 hover:border-sara-ink">
                                                        <div className="flex items-start justify-between gap-4">
                                                            <div>
                                                                <p className="text-3xl leading-none text-sara-ink">
                                                                    Sara - {index < 10 ? `000${index}` : (index < 100 ? `00${index}` : (index < 1000 ? `0${index}` : `${index}`))}
                                                                </p>

                                                                <p className="mt-2 text-xs text-sara-stone">
                                                                    {formatDate(order?.fecha)}
                                                                </p>
                                                            </div>

                                                            <div className="shrink-0">
                                                                <OrderStatusBadge status={order.estadoVenta} deliveryType={undefined} />
                                                            </div>
                                                        </div>

                                                        <div className="mt-5 flex items-end justify-between gap-4">
                                                            <div className="flex items-center gap-2">
                                                                {order?.imagenes?.split(",").map((imagen) => imagen.trim()).filter(Boolean)
                                                                    .map((imagen, index) => {
                                                                        const imagenUrl = imagen.startsWith("http")
                                                                            ? imagen
                                                                            : `${import.meta.env.VITE_API_URL}${imagen}`;

                                                                        return (
                                                                            <div key={`${order.id}-${index}`} className="h-16 w-12 shrink-0 overflow-hidden bg-sara-sand">
                                                                                <img src={imagenUrl} alt={`Producto ${index + 1}`} className="h-full w-full object-cover" />
                                                                            </div>
                                                                        );
                                                                    })}
                                                            </div>

                                                            {/* Cantidad y precio */}
                                                            <div className="text-right">
                                                                <p className="text-xs text-sara-stone">
                                                                    {order?.cantidadProductos}{" "}
                                                                    {order?.cantidadProductos === 1
                                                                        ? "producto"
                                                                        : "productos"}
                                                                </p>

                                                                <p className="mt-0.5 text-base font-medium text-sara-ink">
                                                                    {formatPrice(order?.total)}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </>
                        )}
                    </div>
                </>
            )}
        </>
    );
}