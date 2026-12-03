import { useEffect, useState } from "react";
import type { CartProduct } from "../Carro/variables/CartLine";
import OrderTotals from "../Carro/variables/OrderTotal";
import { obtenerPerfil } from "../../../servicios/auth/UsuarioServicio";
import { eliminarCarroPorProductoApi, obtenerCarro } from "../../../servicios/carro/CarroServicio";
import { Link } from "react-router";
import ContactStep from "./variables/ContactStep";
import DeliveryStep from "./variables/DeliveryStep";
import PaymentStep from "./variables/PaymentStep";
import type { ProductoCompleto } from "../../../servicios/productos/interfaz/ProductoInterfaz";
import Swal from "sweetalert2";
import type { HistorialRequest, VentaRequest } from "../../../servicios/historiales/interfaz/HistorialInterfaz";
import { registrarHistorialSalida } from "../../../servicios/historiales/HistorialServicio";
import { actualizarCantidadProducto } from "../../../servicios/productos/ProductoServicio";

interface Componentes {
    number: any;
    title: any;
    state: any;
    summary: any;
    onEdit: any;
    children: any;
}

function StepSection({ number, title, state, summary, onEdit, children }: Componentes) {
    return (
        <section className="border-b border-sara-line py-8 first:pt-0" aria-label={title}>
            <header className="flex items-center gap-4">
                <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[12px] font-semibold ${state === 'todo' ? 'border-sara-line text-sara-stone' : 'border-sara-ink bg-sara-ink text-white'
                        }`}
                >
                    {number}
                </span>
                <h2 className={`flex-1 text-3xl ${state === 'todo' ? 'text-sara-stone' : ''}`}>{title}</h2>
                {state === 'done' && (
                    <button type="button" onClick={onEdit} className="border-b border-sara-ink pb-0.5 text-[12px] font-semibold">
                        Editar
                    </button>
                )}
            </header>
            {state === 'done' && summary && <p className="mt-3 pl-12 text-[12px] leading-6 text-sara-stone">{summary}</p>}
            {state === 'active' && <div className="mt-8 md:pl-12">{children}</div>}
        </section>
    );
}

export default function Check() {
    const [products, setProducts] = useState<CartProduct[]>([]);
    const [usuarioId, setUsuarioId] = useState<number | null>(null);
    const [usuarioNombre, setUsuarioNombre] = useState<any | null>(null);
    const [usuarioApellido, setUsuarioApellido] = useState<any | null>(null);
    const [usuarioCorreo, setUsuarioCorreo] = useState<any | null>(null);
    const [usuarioCelular, setUsuarioCelular] = useState<any | null>(null);
    const [cargando, setCargando] = useState(true);
    const [productos, setProductos] = useState<ProductoCompleto[]>([]);

    const [direccion, setDireccion] = useState<any>();

    const [delivery, setDelivery] = useState({
        tipo: '',
        direccion: '',
    });

    const [metodoPagoSeleccionado, setMetodoPagoSeleccionado] = useState<any | null>(null);
    const EMPTY_ = { number: '', name: '', expiry: '', cvv: '' };
    const [payment, setPayment] = useState({ method: 'tienda', operation: '', card: EMPTY_ });

    const [step, setStep] = useState(1);
    const stepState = (n: any) => (step === n ? 'active' : step > n ? 'done' : 'todo');

    const [submitting, setSubmitting] = useState(false);
    const fechaActual = new Date().toISOString().split("T")[0];
    const [carroId, setCarroId] = useState<any>();

    useEffect(() => {
        async function cargarDatos() {
            try {
                setCargando(true);

                const dataUsuario = await obtenerPerfil();
                setUsuarioId(dataUsuario?.id);
                setUsuarioNombre(dataUsuario?.nombre);
                setUsuarioApellido(dataUsuario?.apellido);
                setUsuarioCorreo(dataUsuario?.username);
                setUsuarioCelular(dataUsuario?.celular)

                const dataProductos = await obtenerCarro(dataUsuario.id);
                setProductos(dataProductos)

                setProducts(
                    (dataProductos ?? []).map((producto: any) => ({
                        ...producto,
                        qty: 1
                    }))
                );
            } catch (error) {
                console.error("Error al cargar datos:", error);
                setProducts([]);
            } finally {
                setCargando(false);
            }
        }

        cargarDatos();
    }, []);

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

    const onContinue = () => {
        setStep(step + 1)
    }
    
    const realizarVenta = async () => {
        if (!usuarioNombre.trim() || !usuarioApellido.trim() || !String(usuarioCelular ?? "").trim()) {
            Swal.fire({
                icon: "warning",
                title: "Campos incompletos",
                text: "Complete todos sus datos."
            });
            return;
        } else if (delivery.direccion.length === 0) {
            Swal.fire({
                icon: "warning",
                title: "Oops...",
                text: "Elija una dirección para la entrega."
            });
            return;
        } else if (metodoPagoSeleccionado === null || metodoPagoSeleccionado === undefined) {
            Swal.fire({
                icon: "warning",
                title: "Oops...",
                text: "Elija un método de pago."
            });
            return;
        }

        try {
            const detalles = products.map(producto => ({
                productoId: producto.id,
                cantidad: Number(producto.qty),
                total: Number(producto.precioVenta) * Number(producto.qty)
            }));

            const total = detalles.reduce(
                (acumulado, producto) => acumulado + producto.total,
                0
            );

            const historial: HistorialRequest = {
                fecha: fechaActual,
                tipo: "Salida",
                cantidad_productos: detalles.reduce(
                    (acumulado, producto) => acumulado + producto.cantidad,
                    0
                ),
                total: total
            };

            const venta: VentaRequest = {
                usuarioId: usuarioId,
                direccion: delivery.direccion,
                metodoPagoId: metodoPagoSeleccionado,
                fecha: fechaActual
            }

            const resultado = await registrarHistorialSalida(
                historial,
                venta,
                detalles
            );

            await Promise.all(
                products.map(producto =>
                    actualizarCantidadProducto(
                        producto.id,
                        {
                            cantidad: producto.cantidad - Number(producto.qty)
                        }
                    )
                )
            );

            console.log("Historial registrado:", resultado);

            Swal.fire({
                icon: "success",
                title: "Venta registrada",
                text: "El historial y sus productos se registraron correctamente.",
                timer: 1200,
                showConfirmButton: false
            });

            await Promise.all(
                products.map((producto) =>
                    eliminarCarroPorProductoApi(producto.id)
                )
            );

        } catch (error) {
            console.error("Error al registrar entrada:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo completar el registro de la entrada."
            });
        }
    }

    return (
        <>
            <div className="page-container pb-24 pt-14">
                <Link to="/carrito" className="text-[12px] font-semibold text-sara-stone hover:text-sara-ink">
                    ← Volver al carrito
                </Link>
                <h1 className="mt-6 text-6xl tracking-[-0.03em]">Finalizar compra</h1>

                <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px] xl:gap-20">
                    <div>
                        <StepSection number={1} title="Tus datos" state={stepState(1)} onEdit={() => setStep(1)} summary={`${usuarioNombre} ${usuarioApellido} · ${usuarioCorreo} · ${usuarioCelular}`}>
                            <ContactStep nombre={usuarioNombre} apellido={usuarioApellido} correo={usuarioCorreo} celular={usuarioCelular} onContinue={onContinue} />
                        </StepSection>

                        <StepSection number={2} title="Entrega" state={stepState(2)} onEdit={() => setStep(2)} summary={
                            delivery.tipo === 'tienda'
                                ? 'Retiro en tienda'
                                : `Envío a domicilio · `
                        }>
                            <DeliveryStep delivery={delivery} setDelivery={setDelivery} onContinue={onContinue} />
                        </StepSection>

                        <StepSection number={3} title="Pago" state={stepState(3)}>
                            <PaymentStep payment={payment} setPayment={setPayment} deliveryType={delivery.tipo} total={totals.total} metodoPagoSeleccionado={metodoPagoSeleccionado} setMetodoPagoSeleccionado={setMetodoPagoSeleccionado} />

                            <button type="button" onClick={realizarVenta} disabled={submitting} className="btn-primary mt-8 w-full sm:w-auto sm:min-w-[280px]">
                                {submitting ? 'Procesando…' : 'Comprar'}
                            </button>
                        </StepSection>
                    </div>

                    <aside className="h-fit bg-sara-mist px-7 py-8 lg:sticky lg:top-28" aria-label="Resumen del pedido">
                        <h2 className="text-3xl">Tu pedido</h2>
                        <ul className="mt-6 divide-y divide-sara-ink/10">
                            {products.map((l) => {
                                const primeraImagen = l.imagenes?.split(", ")[0];

                                return (
                                    <li key={l.id} className="flex gap-4 py-4 first:pt-0">
                                        <div className="relative h-20 w-16 shrink-0 bg-sara-sand">
                                            <img src={primeraImagen?.startsWith("http") ? primeraImagen : `${import.meta.env.VITE_API_URL}${primeraImagen}`} alt="" className="h-full w-full object-cover" />
                                            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-sara-ink px-1 text-[10px] font-semibold text-white">
                                                {l.qty}
                                            </span>
                                        </div>
                                        <div className="flex-1 text-[12px]">
                                            <p className="text-lg leading-tight">{l.nombre}</p>
                                            <p className="mt-1 text-sara-stone">
                                                Talla: {l.tallasSeleccionadas}
                                            </p>
                                            <p className="mt-1 text-sara-stone">
                                                Colores: {l.coloresSeleccionados}
                                            </p>
                                        </div>
                                        <p className="text-[13px]">S/. {(l.qty) * (l.precioVenta)}</p>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="mt-6 border-t border-sara-ink/15 pt-6">
                            <OrderTotals totals={totals} />
                        </div>
                    </aside>
                </div>
            </div>
        </>
    )
}