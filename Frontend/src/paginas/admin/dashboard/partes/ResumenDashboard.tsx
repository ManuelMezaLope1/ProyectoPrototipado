import { BadgePercent, Book, Package } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import GraficoHistorico from "../graficos/Historico";
import UltimosMovimientos from "./PaginaDashboard/UltimosMovimientos";
import { Cargando } from "../../../../componentes/extra/Cargando";
import { obtenerProductoCompletoPorFiltros, obtenerProductos } from "../../../../servicios/productos/ProductoServicio";
import { obtenerCategorias } from "../../../../servicios/categorias/CategoriaServicio";
import { obtenerPromociones } from "../../../../servicios/promociones/PromocionServicio";

const estilos: Record<string, CSSProperties> = {
    kpiGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '14px',
        marginBottom: '20px',
    },

    kpiCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '8px',
        padding: '16px',
        position: 'relative',
        background: '#ffffff',
        border: '1px solid rgba(15, 23, 42, 0.08)',
        borderRadius: '14px',
        boxShadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
        transition: 'transform .22s ease, box-shadow .22s ease, border-color .22s ease',
        color: '#0f172a',
    },

    kpiCardH3: {
        fontFamily: "'Manrope', 'sans-serif'",
        fontSize: '1.4rem',
        fontWeight: '800',
        margin: '0',
        lineHeight: '1.1',
        color: 'var(--text-primary)',
    },

    kpiIcon: {
        flexShrink: '0',
        width: '42px',
        height: '42px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'color-mix(in srgb, #5b8cff 14%, transparent)',
        color: '#5b8cff',
    },

    kpiBody: {
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
    },

    kpiLabel: {
        color: '#64748b',
        fontSize: '.73rem',
        fontWeight: '600',
        textTransform: 'capitalize',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    }
};

export default function ResumenDashboard() {
    const [loading, setLoading] = useState(false);
    const [productos, setProductos]=useState<any>(null);
    const [categorias, setCategorias]=useState<any>(null);
    const [promociones, setPromociones]=useState<any>(null);

    useEffect(() => {
        async function cargarDatos() {
            try {
                setLoading(true);

                const [dataProductos, dataCategorias, dataPromociones]=await Promise.all([
                    obtenerProductos(),
                    obtenerCategorias(),
                    obtenerPromociones()
                ])

                setProductos(dataProductos);
                setCategorias(dataCategorias);
                setPromociones(dataPromociones);

                await new Promise(resolve => setTimeout(resolve, 150));
                await new Promise(resolve => setTimeout(resolve, 1500));
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        cargarDatos();
    }, [])

    const indicadores = [
        { id: 1, valor: productos?.length ?? 0, label: 'productos', icon: Package },
        { id: 2, valor: categorias?.length ?? 0, label: 'categorias', icon: Book },
        { id: 3, valor: promociones?.length ?? 0, label: 'promociones', icon: BadgePercent },
    ];

    return (
        <>
            {loading ? (
                <div className="flex items-center justify-center mt-5">
                    <Cargando mensaje="Cargando resumen..." />
                </div>
            ) : (
                <>
                    <div style={estilos.kpiGrid}>
                        {indicadores.map((item) => (
                            <div key={item.id} style={estilos.kpiCard}>
                                <span style={estilos.kpiIcon}>
                                    <item.icon size={24} strokeWidth={1.5} />
                                </span>

                                <div style={estilos.kpiBody}>
                                    <h3 style={estilos.kpiCardH3}>
                                        {item.valor}
                                    </h3>

                                    <span style={estilos.kpiLabel}>
                                        {item.label}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <GraficoHistorico></GraficoHistorico>
                    <br />
                    <UltimosMovimientos ultimasEntradas={[]} ultimasSalidas={[]}></UltimosMovimientos>
                </>
            )}
        </>
    )
}