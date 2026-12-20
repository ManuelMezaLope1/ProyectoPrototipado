
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import CartLine, { type CartProduct } from "./variables/CartLine";
import OrderTotals from "./variables/OrderTotal";
import { useEffect, useState } from "react";
import { obtenerPerfil } from "../../../servicios/auth/UsuarioServicio";
import {
    eliminarCarroPorProductoApi,
    obtenerCarro
} from "../../../servicios/carro/CarroServicio";
import { Cargando } from "../../../componentes/extra/Cargando";

export default function Carro() {
    const [products, setProducts] = useState<CartProduct[]>([]);
    const [usuarioId, setUsuarioId] = useState<any | null>(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        async function cargarDatos() {
            try {
                setCargando(true);

                const dataUsuario = await obtenerPerfil();
                setUsuarioId(dataUsuario?.id);

                const dataProductos = await obtenerCarro(dataUsuario.id);

                setProducts(
                    (dataProductos ?? []).map((producto: any) => ({
                        ...producto,
                        qty: 1
                    }))
                );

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

    const onRemove = async (id: number) => {
        try {
            await eliminarCarroPorProductoApi(id);

            const dataProductos = await obtenerCarro(usuarioId);

            setProducts(
                (dataProductos ?? []).map((producto: any) => ({
                    ...producto,
                    qty: 1
                }))
            );
        } catch (error) {
            console.error("Error al eliminar producto:", error);
        }
    };

    const updateQty = (id: number, qty: number) => {
        setProducts((prev) =>
            prev.map((product) =>
                product.id === id
                    ? {
                        ...product,
                        qty: Math.max(
                            1,
                            Math.min(qty, Number(product.cantidad ?? 0))
                        )
                    }
                    : product
            )
        );
    };

    const subtotal = products.reduce(
        (acc, product) =>
            acc + Number(product.precioVenta ?? 0) * product.qty,
        0
    );

    const totals = {
        original: subtotal,
        savings: 0,
        shipping: 0,
        total: subtotal
    };

    return (
        <>
            <>
                <div className="page-container pb-24 pt-14">
                    <span className="eyebrow">Tu selección</span>
                    <h1 className="mt-6 text-6xl tracking-[-0.03em]">
                        Carrito
                    </h1>

                    {cargando ? (
                        <div className="flex items-center justify-center mt-5">
                            <Cargando mensaje="Cargando productos..." />
                        </div>
                    ) : products.length === 0 ? (
                        <div className="mt-12 border border-dashed border-sara-line px-6 py-24 text-center">
                            <p className="text-[14px] text-sara-stone">
                                Tu carrito está vacío.
                            </p>

                            <Link to="/catalogo" className="btn-primary mt-8">
                                Explorar catálogo
                            </Link>
                        </div>
                    ) : (
                        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px] xl:gap-20">
                            <section aria-label="Productos en el carrito">
                                <p className="border-b border-sara-line pb-4 text-[12px] text-sara-stone">
                                    {products.length}{" "}
                                    {products.length === 1 ? "producto" : "productos"}
                                </p>

                                <ul className="divide-y divide-sara-line">
                                    {products.map((line) => (
                                        <CartLine key={line.id} line={line} onQty={(qty) => updateQty(line?.id ?? 0, qty)} onRemove={() => onRemove(line?.id ?? 0)} />
                                    ))}
                                </ul>
                            </section>

                            <aside className="h-fit bg-sara-mist px-7 py-8 lg:sticky lg:top-28">
                                <h2 className="text-3xl">Resumen</h2>

                                <div className="mt-8">
                                    <OrderTotals totals={totals} shippingNote="Se calcula en el checkout" />
                                </div>

                                <Link to="/check" className="btn-primary mt-8 w-full">
                                    Continuar con la compra
                                    <ArrowRight size={18} strokeWidth={1.8} />
                                </Link>

                                <p className="mt-2 text-center text-[11px] text-sara-stone">
                                    Retiro en tienda gratis · Envío a domicilio desde el siguiente paso
                                </p>
                            </aside>
                        </div>
                    )}
                </div>
            </>
        </>
    );
}