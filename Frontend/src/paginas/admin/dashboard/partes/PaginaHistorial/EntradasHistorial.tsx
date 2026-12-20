import { ArrowDownLeft, History, Package, Boxes, Wallet, Eye, Info } from "lucide-react";
import { useEffect, useState } from "react";
import { obtenerDetallesHistorialEntrada, obtenerPrincipalHistorialEntrada } from "../../../../../servicios/historiales/HistorialServicio";
import type { PrincipalHistorial } from "../../../../../servicios/historiales/interfaz/HistorialInterfaz";
import Modal from "../../variables/Modal";
import { Cargando } from "../../../../../componentes/extra/Cargando";

export default function EntradasHistorial() {
    const [historialPrincipal, setHistorialPrincipal] = useState<PrincipalHistorial[]>([]);
    const [cantidadCompras, setCantidadCompras] = useState<any>();
    const [totalProductos, setTotalProductos] = useState<any>();
    const [totalUnidades, setTotalUnidades] = useState<any>();
    const [totalGeneral, setTotalGeneral] = useState<any>();

    const [modalAbierto, setModalAbierto] = useState(false);
    const [detallesHistorial, setDetallesHistorial] = useState<any>();

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function cargarDatos() {
            try {
                setLoading(true);

                const [dataHistorialEntrada] = await Promise.all([
                    obtenerPrincipalHistorialEntrada()
                ]);

                setHistorialPrincipal(dataHistorialEntrada);

                setCantidadCompras(dataHistorialEntrada.length)
                setTotalProductos(dataHistorialEntrada.reduce((total, cp) => total + cp.cantidadProductos, 0))
                setTotalUnidades(dataHistorialEntrada.reduce((total, tp) => total + tp.cantidadUnidades, 0))
                setTotalGeneral(dataHistorialEntrada.reduce((total, tu) => total + tu.total, 0));

                await new Promise(resolve => setTimeout(resolve, 150));
                await new Promise(resolve => setTimeout(resolve, 1500));
            } catch (error) {
                console.error("Error al cargar datos:", error);
            } finally {
                setLoading(false);
            }
        }

        cargarDatos();
    }, [])

    const indicadores = [
        { label: "Registros", valor: cantidadCompras, icon: History },
        { label: "Productos", valor: totalProductos, icon: Package },
        { label: "Unidades", valor: totalUnidades, icon: Boxes },
        { label: "Total", valor: `S/ ${Number(totalGeneral).toFixed(2)}`, icon: Wallet },
    ];

    const detallesEntrada = async (id: number) => {
        const det = await obtenerDetallesHistorialEntrada(id);
        setDetallesHistorial(det);
    }

    return (
        <>
            {loading ? (
                <div className="flex items-center justify-center mt-5">
                    <Cargando mensaje="Cargando entradas..." />
                </div>
            ) : (
                <>
                    <section className="overflow-hidden border border-sara-line bg-white">
                        <div className="flex items-center gap-3 border-b border-sara-line px-6 py-5">
                            <div className="flex h-11 w-11 items-center justify-center bg-green-50">
                                <ArrowDownLeft size={21} className="text-green-700" />
                            </div>

                            <div>
                                <h2 className="text-lg font-medium text-sara-ink">
                                    Historial de entradas
                                </h2>
                                <p className="mt-1 text-xs text-sara-stone">
                                    Registro de productos incorporados al inventario
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 border-b border-sara-line bg-sara-cream/30 p-5 xl:grid-cols-4">
                            {indicadores?.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div key={index} className="border border-sara-line bg-white p-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-sara-stone">{item.label}</span>
                                            <Icon size={17} className="text-sara-brown" />
                                        </div>

                                        <p className="mt-3 text-xl font-medium text-sara-ink">
                                            {item.valor}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {historialPrincipal?.length === 0 ? (
                            <div className="px-6 py-14 text-center">
                                <Info size={30} className="mx-auto text-sara-stone" />

                                <h3 className="mt-4 text-sm font-medium text-sara-ink">
                                    Sin historial de entradas
                                </h3>

                                <p className="mt-2 text-sm text-sara-stone">
                                    Realiza una entrada para visualizar sus detalles.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[600px] text-center">
                                    <thead>
                                        <tr className="border-b border-sara-line bg-sara-cream/40">
                                            {["Fecha", "Productos", "Unidades", "Total", "Acciones"].map((titulo) => (
                                                <th key={titulo} className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-sara-stone">
                                                    {titulo}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-sara-line">
                                        {historialPrincipal?.map((movimiento) => (
                                            <tr key={movimiento.id} className="transition hover:bg-sara-cream/30">
                                                <td className="px-6 py-4 text-sm text-sara-ink">
                                                    {movimiento.fecha}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-sara-ink">
                                                    {movimiento.cantidadProductos}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-sara-ink">
                                                    {movimiento.cantidadUnidades}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-medium text-sara-ink">
                                                    S/ {Number(movimiento.total).toFixed(2)}
                                                </td>

                                                <td className="px-6 py-4 flex justify-center">
                                                    <button type="button" onClick={() => { setModalAbierto(true); detallesEntrada(movimiento.id) }} title="Ver detalles" className="flex h-9 w-9 items-center justify-center border border-sara-line text-sara-stone transition hover:border-sara-brown hover:bg-sara-cream hover:text-sara-ink">
                                                        <Eye size={17} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>

                    <Modal maxWidth="max-w-xl" abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Detalles de la Entrada" >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {detallesHistorial?.map((dh: any) => {
                                const imagenes = dh?.imagenes
                                    ?.split(",")
                                    .map((imagen: string) => imagen.trim())
                                    .filter(Boolean) ?? [];

                                const imagen = imagenes[0];

                                const imagenUrl = imagen
                                    ? imagen.startsWith("http")
                                        ? imagen
                                        : `${import.meta.env.VITE_API_URL}${imagen}`
                                    : null;

                                return (
                                    <div key={dh.id} className="overflow-hidden border border-sara-line bg-white transition hover:border-sara-stone">
                                        <div className="relative aspect-[4/3] bg-sara-cream">
                                            {imagenUrl ? (
                                                <img
                                                    src={imagenUrl}
                                                    alt={`Producto ${dh.nombre}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-sm text-sara-stone">
                                                    Sin imagen
                                                </div>
                                            )}

                                            <span className="absolute right-3 top-3 bg-white px-3 py-1 text-xs text-sara-ink">
                                                {dh.categoria}
                                            </span>
                                        </div>

                                        <div className="space-y-4 p-4">
                                            <div>
                                                <h3 className="font-semibold text-sara-ink">
                                                    {dh.nombre}
                                                </h3>
                                                <p className="mt-1 text-xs text-sara-stone">
                                                    {dh.categoria}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-between border-t border-sara-line pt-3">
                                                <div>
                                                    <p className="text-xs text-sara-stone">
                                                        Cantidad
                                                    </p>
                                                    <p className="mt-1 text-sm font-medium text-sara-ink">
                                                        {dh.cantidad} unidades
                                                    </p>
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-xs text-sara-stone">
                                                        Total
                                                    </p>
                                                    <p className="mt-1 text-base font-semibold text-sara-ink">
                                                        S/ {Number(dh.total).toFixed(2)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-8 flex justify-end border-t border-sara-line pt-5">
                            <button type="button" onClick={() => setModalAbierto(false)} className="bg-sara-ink px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-sara-brown">
                                Cerrar
                            </button>
                        </div>
                    </Modal>
                </>
            )}
        </>
    );
}