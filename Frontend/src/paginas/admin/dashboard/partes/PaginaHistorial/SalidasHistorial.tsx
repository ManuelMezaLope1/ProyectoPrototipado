import { ArrowUpRight, History, Package, Boxes, Wallet, Eye, Info, User, Mail, MapPin, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";
import { obtenerDetallesHistorialSalida, obtenerPrincipalHistorialSalida } from "../../../../../servicios/historiales/HistorialServicio";
import type { PrincipalHistorial } from "../../../../../servicios/historiales/interfaz/HistorialInterfaz";
import { Cargando } from "../../../../../componentes/extra/Cargando";
import Modal from "../../variables/Modal";

export default function SalidasHistorial() {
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
                const [dataHistorialSalida] = await Promise.all([
                    obtenerPrincipalHistorialSalida()
                ]);

                setHistorialPrincipal(dataHistorialSalida);

                setCantidadCompras(dataHistorialSalida.length)
                setTotalProductos(dataHistorialSalida.reduce((total, cp) => total + cp.cantidadProductos, 0));
                setTotalUnidades(dataHistorialSalida.reduce((total, tp) => total + tp.cantidadUnidades, 0));
                setTotalGeneral(dataHistorialSalida.reduce((total, tu) => total + tu.total, 0));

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

    const detallesSalida = async (id: number) => {
        const datos = await obtenerDetallesHistorialSalida(id);
        setDetallesHistorial(datos);
    }

    return (
        <>
            {loading ? (
                <div className="flex items-center justify-center mt-5">
                    <Cargando mensaje="Cargando salidas..." />
                </div>
            ) : (
                <>
                    <section className="overflow-hidden border border-sara-line bg-white">
                        <div className="flex items-center gap-3 border-b border-sara-line px-6 py-5">
                            <div className="flex h-11 w-11 items-center justify-center bg-red-50">
                                <ArrowUpRight size={21} className="text-red-600" />
                            </div>

                            <div>
                                <h2 className="text-lg font-medium text-sara-ink">
                                    Historial de salidas
                                </h2>
                                <p className="mt-1 text-xs text-sara-stone">
                                    Registro de productos retirados del inventario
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
                                    Sin historial de salidas
                                </h3>

                                <p className="mt-2 text-sm text-sara-stone">
                                    Espera una salida para visualizar sus detalles.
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
                                                    <button type="button" onClick={() => { setModalAbierto(true); detallesSalida(movimiento.id) }} title="Ver detalles" className="flex h-9 w-9 items-center justify-center border border-sara-line text-sara-stone transition hover:border-sara-brown hover:bg-sara-cream hover:text-sara-ink">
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

                    <Modal maxWidth="max-w-xl" abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Detalles de la Salida" >
                        <div className="grid grid-cols-1-gap-4">
                            {detallesHistorial?.map((dh: any) => {
                                const imagenes = dh.imagenes
                                    ? dh.imagenes.split(",").map((img: string) => img.trim())
                                    : [];

                                return (
                                    <>
                                        <section>
                                            <div className="mb-4 flex items-center gap-2">
                                                <Package size={16} className="text-sara-stone" />
                                                <h3 className="text-xs font-semibold uppercase tracking-[0.2em]">
                                                    Producto
                                                </h3>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                                {imagenes?.map((img: string, index: number) => (
                                                    <div
                                                        key={`${img}-${index}`}
                                                        className="aspect-[3/4] overflow-hidden bg-sara-cream"
                                                    >
                                                        <img
                                                            src={
                                                                img.startsWith("http")
                                                                    ? img
                                                                    : `${import.meta.env.VITE_API_URL}${img}`
                                                            }
                                                            alt={`${dh.nombre} ${index + 1}`}
                                                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                                        />
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-5 flex items-center justify-between">
                                                <div>
                                                    <h4 className="font-display text-2xl text-sara-ink">
                                                        {dh.nombre}
                                                    </h4>
                                                    <p className="mt-1 text-xs text-sara-stone">
                                                        Categoría: {dh.categoria}
                                                    </p>
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-[10px] uppercase tracking-widest text-sara-stone">
                                                        Cantidad
                                                    </p>
                                                    <p className="mt-1 text-lg">{dh.cantidad}</p>
                                                </div>
                                            </div>
                                        </section>

                                        <section className="border-t border-sara-line pt-6">
                                            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">
                                                Información del cliente
                                            </h3>

                                            <div className="grid gap-5 sm:grid-cols-2">
                                                <div className="flex items-start gap-3">
                                                    <User size={17} className="mt-0.5 text-sara-stone" />
                                                    <div>
                                                        <p className="text-[10px] uppercase tracking-widest text-sara-stone">
                                                            Cliente
                                                        </p>
                                                        <p className="mt-1 text-sm">{detallesHistorial.usuario}</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-3">
                                                    <Mail size={17} className="mt-0.5 text-sara-stone" />
                                                    <div>
                                                        <p className="text-[10px] uppercase tracking-widest text-sara-stone">
                                                            Correo
                                                        </p>
                                                        <p className="mt-1 text-sm break-all">
                                                            {dh.username}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-3 sm:col-span-2">
                                                    <MapPin size={17} className="mt-0.5 text-sara-stone" />
                                                    <div>
                                                        <p className="text-[10px] uppercase tracking-widest text-sara-stone">
                                                            Dirección de entrega
                                                        </p>
                                                        <p className="mt-1 text-sm leading-relaxed">
                                                            {dh.direccion}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-3 sm:col-span-2">
                                                    <CreditCard size={17} className="mt-0.5 text-sara-stone" />
                                                    <div>
                                                        <p className="text-[10px] uppercase tracking-widest text-sara-stone">
                                                            Método de pago
                                                        </p>
                                                        <p className="mt-1 text-sm">
                                                            {dh.metodoPago}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </section>


                                        <section className="border-t border-sara-line pt-6">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs uppercase tracking-[0.2em] text-sara-stone">
                                                    Total de salida
                                                </span>

                                                <p className="font-display text-3xl text-sara-ink">
                                                    S/ {Number(dh.total).toFixed(2)}
                                                </p>
                                            </div>
                                        </section>
                                    </>
                                )
                            })}
                        </div>
                    </Modal>
                </>
            )}
        </>
    );
}