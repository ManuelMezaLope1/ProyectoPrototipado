import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import TituloPanel from '../variables/TituloPanel';
import { formatPrice } from '../../catalogo/variable/ProductVariable';
import { formatDate } from '../../../../data/Format';
import OrderStatusBadge from '../variables/OrderStatusBadge';
import { useOrders } from '../../../../contexto/OrderContexto';
import { useStore } from '../../../../contexto/TiendaContexto';
import { useEffect, useState } from 'react';
import { obtenerPerfil } from '../../../../servicios/auth/UsuarioServicio';
import type { StatInterfaz } from '../../../../interfaz/global/StatInterfaz';
import type { ResumenInterfaz } from '../../../../interfaz/paginas/ResumenInterfaz';
import { Cargando } from '../../../../componentes/extra/Cargando';
import { obtenerDirecciones } from '../../../../servicios/direcciones/DireccionServicio';
import { obtenerPedidos } from '../../../../servicios/historiales/HistorialServicio';
import { obtenerFavoritos } from '../../../../servicios/favoritos/FavoritosServicio';

function Stat({ tab, value, label, onTabChange }: StatInterfaz) {
    return (
        <button type="button" onClick={() => onTabChange(tab)} className="group border border-sara-line px-6 py-6 transition-colors hover:border-sara-ink cursor-pointer">
            <p className="font-display text-5xl">{value}</p>
            <p className="mt-2 flex items-center justify-between text-[12px] text-sara-stone">
                {label}
                <ArrowRight size={16} strokeWidth={1.6} className="transition-transform group-hover:translate-x-1" />
            </p>
        </button>
    );
}

export default function Resumen({ onTabChange }: ResumenInterfaz) {
    const [usuario, setUsuario] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [pedidos, setPedidos] = useState<any>(null);
    const [favoritos, setFavoritos] = useState<any>(null);
    const [direcciones, setDirecciones] = useState<any>(null);
    const [ultimoPedido, setUltimoPedido] = useState<any>(null);

    useEffect(() => {
        async function cargarPerfil() {
            try {
                setLoading(true);

                const data = await obtenerPerfil();
                setUsuario(data);

                const [dataPedidos, dataFavoritos, dataDirecciones] = await Promise.all([
                    obtenerPedidos(data?.id),
                    obtenerFavoritos(data?.id),
                    obtenerDirecciones(data?.id)
                ]);

                setPedidos(dataPedidos);
                setFavoritos(dataFavoritos);
                setDirecciones(dataDirecciones);
                setUltimoPedido(dataPedidos[0]);

                await new Promise(resolve => setTimeout(resolve, 150));
                await new Promise(resolve => setTimeout(resolve, 1500));
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        cargarPerfil();
    }, []);

    return (
        <>
            {loading ? (
                <div className="flex items-center justify-center mt-5">
                    <Cargando mensaje="Cargando resumen..." />
                </div>
            ) : (
                <div>
                    <TituloPanel eyebrow="Resumen" title="Tu cuenta" />

                    <div className="mt-10 grid gap-5 sm:grid-cols-3">
                        <Stat tab="pedidos" value={pedidos?.length} label="Pedidos" onTabChange={onTabChange} />
                        <Stat tab="favoritos" value={favoritos?.length} label="Favoritos" onTabChange={onTabChange} />
                        <Stat tab="direcciones" value={direcciones?.length ?? 0} label="Direcciones" onTabChange={onTabChange} />
                    </div>

                    <section className="mt-12" aria-label="Último pedido">
                        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em]">Último pedido</h3>
                        {pedidos?.length === 0 ? (
                            <div className="mt-4 border border-dashed border-sara-line px-6 py-12 text-center">
                                <p className="text-[13px] text-sara-stone">Aún no tienes pedidos.</p>
                                <Link to="/catalogo" className="btn-primary mt-6">
                                    Explorar catálogo
                                </Link>
                            </div>
                        ) : (
                            ultimoPedido && (
                                <Link key={ultimoPedido.id} to={`/cuenta/pedidos/${ultimoPedido.id}`} className="group mt-4 block border border-sara-line bg-white p-5 transition-all duration-300 hover:border-sara-ink sm:p-6">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex gap-5">
                                            <div className="h-28 w-24 shrink-0 overflow-hidden bg-sara-cream">
                                                {ultimoPedido.imagenes && (
                                                    <img src={`${import.meta.env.VITE_API_URL}${ultimoPedido.imagenes.split(",")[0].trim()}`} alt={`Pedido ${ultimoPedido.id}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                                                )}
                                            </div>

                                            <div className="flex min-w-0 flex-1 flex-col justify-center">
                                                <h3 className="font-display text-2xl tracking-tight text-sara-ink">
                                                    Pedido #{ultimoPedido.id}
                                                </h3>

                                                <p className="mt-1 text-xs text-sara-stone">
                                                    {formatDate(ultimoPedido.fecha)}
                                                </p>

                                                <div className="mt-3 flex items-center gap-2 text-xs text-sara-stone">
                                                    <span>{ultimoPedido.cantidadProductos} {ultimoPedido === 1 ? 'producto' : 'productos'}</span>
                                                    <span>-</span>
                                                    <span>{ultimoPedido.metodoPago}</span>
                                                </div>

                                                <p className="mt-2 text-lg font-medium text-sara-ink">
                                                    {formatPrice(ultimoPedido.total)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-up justify-center">
                                            <OrderStatusBadge status={ultimoPedido.estadoVenta} />
                                        </div>
                                    </div>

                                    <div className="mt-5 border-t border-sara-line pt-4">
                                        <div className="flex items-start gap-2">
                                            <MapPin size={15} className="mt-0.5 shrink-0 text-sara-stone" />
                                            <p className="text-xs leading-relaxed text-sara-stone">
                                                {ultimoPedido.direccion}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-sara-line pt-4">
                                        <span className="text-[10px] uppercase tracking-[0.2em] text-sara-stone">
                                            Ver detalles
                                        </span>
                                        <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            )
                        )}
                    </section>

                    <section className="mt-12 bg-sara-mist px-7 py-7" aria-label="Tus datos">
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em]">Tus datos</h3>
                            <Link to="/cuenta/datos" className="border-b border-sara-ink pb-0.5 text-[12px] font-semibold">
                                Editar
                            </Link>
                        </div>
                        <dl className="mt-5 grid gap-4 text-[13px] sm:grid-cols-2">
                            <div>
                                <dt className="text-[11px] text-sara-stone">Nombre</dt>
                                <dd>
                                    {usuario?.nombre} {usuario?.apellido}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[11px] text-sara-stone">Correo</dt>
                                <dd>{usuario?.username}</dd>
                            </div>
                            <div>
                                <dt className="text-[11px] text-sara-stone">Celular</dt>
                                <dd>{usuario?.celular}</dd>
                            </div>
                            <div>
                                <dt className="text-[11px] text-sara-stone">DNI</dt>
                                <dd>{usuario?.dni || '—'}</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            )}
        </>
    );
}