import { QrCode } from "lucide-react";
import { WALLET } from "../../../../data/DatosCuenta";
import Field from "../../../../data/Field";
import { cardBrand, formatCardNumber, formatExpiry } from "../../../../data/Validadores";
import RadioCard from "./RadioCard";
import { formatPrice } from "../../catalogo/variable/ProductVariable";
import { obtenerMetodoPago } from "../../../../servicios/carro/CarroServicio";
import { useEffect, useState } from "react";

const SUBTITLES = {
  tienda: {
    tienda: 'Reservamos tus prendas 48 horas y pagas al retirarlas (efectivo o tarjeta).',
    domicilio: 'Pagas al recibir tu pedido (efectivo o Yape/Plin al repartidor).',
  },
  yape: 'Escanea el QR o yapea al número de la tienda.',
  plin: 'Escanea el QR o haz Plin al número de la tienda.',
  tarjeta: 'Visa, Mastercard o American Express.',
};


interface PaymentStepProps {
  payment: any;
  setPayment: React.Dispatch<React.SetStateAction<any>>;
  errors: any;
  deliveryType: string;
  total: number;
  metodoPagoSeleccionado: string | null;
  setMetodoPagoSeleccionado: React.Dispatch<
    React.SetStateAction<string | null>
  >;
}

export default function PaymentStep({
  payment,
  setPayment,
  errors,
  deliveryType,
  total,
  metodoPagoSeleccionado,
  setMetodoPagoSeleccionado
}: PaymentStepProps) {

  const setCard = (field: string, value: string) =>
    setPayment((p: any) => ({
      ...p,
      card: {
        ...p.card,
        [field]: value
      }
    }));

  const [metodoPago, setMetodoPago] = useState<any[]>([]);

  useEffect(() => {
    async function cargarDatos() {
      try {
        const dataMetodoPago = await obtenerMetodoPago();
        setMetodoPago(dataMetodoPago);
      } catch (error) {
        console.error("Error al cargar datos:", error);
        setMetodoPago([]);
      }
    }

    cargarDatos();
  }, []);

  return (
    <div className="space-y-4">

      {metodoPago.map((m) => (
        <RadioCard
          key={m.id}
          name="payment"
          checked={metodoPagoSeleccionado === m.id}
          onChange={() => setMetodoPagoSeleccionado(m.id)}
          title={m.nombre}
          subtitle={m.descripcion}
        >

          {(m.nombre === 'Yape' || m.nombre === 'Plin') && (
            <div className="grid gap-6 sm:grid-cols-[150px_1fr]">
              <div className="flex h-[150px] w-[150px] flex-col items-center justify-center gap-2 border border-dashed border-sara-stone/50 bg-sara-mist text-sara-stone">
                <QrCode size={64} strokeWidth={1.2} />
                <span className="text-[10px] uppercase tracking-[0.14em]">
                  [QR {m.nombre}]
                </span>
              </div>

              <div className="space-y-4 text-[14px] leading-6 text-sara-stone">
                <p>
                  Envía{' '}
                  <strong className="text-sara-ink">
                    {formatPrice(total)}
                  </strong>{' '}
                  al{' '}
                  <strong className="text-sara-ink">
                    {WALLET.number}
                  </strong>{' '}
                  ({WALLET.holder}) y escribe aquí el número de operación.
                </p>

                <p>
                  Validaremos el pago y confirmaremos tu pedido por correo o WhatsApp.
                </p>
              </div>

            </div>
          )}

          {m.nombre === 'Tarjeta de crédito o débito' && (
            <div className="grid gap-5 sm:grid-cols-2">

              <Field label="Número de tarjeta" htmlFor="co-card" className="sm:col-span-2">
                <input
                  id="co-card"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  value={payment?.card?.number || ''}
                  onChange={(e) => setCard('number', formatCardNumber(e.target.value))}
                  placeholder="0000 0000 0000 0000"
                />
              </Field>

              {payment.card.number && (
                <p className="text-[16px] text-sara-stone">
                  {cardBrand(payment.card.number)}
                </p>
              )}

              <Field label="Nombre en la tarjeta" htmlFor="co-card-name" className="sm:col-span-2">
                <input
                  id="co-card-name"
                  autoComplete="cc-name"
                  value={payment?.card?.name || ''}
                  onChange={(e) => setCard('name', e.target.value)}
                />
              </Field>

              <Field label="Vencimiento" htmlFor="co-exp">
                <input
                  id="co-exp"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  value={payment?.card?.expiry || ''}
                  onChange={(e) => setCard('expiry', formatExpiry(e.target.value))}
                  placeholder="MM/AA"
                />
              </Field>

              <Field label="CVV" htmlFor="co-cvv">
                <input
                  id="co-cvv"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  maxLength={4}
                  value={payment?.card?.cvv || ''}
                  onChange={(e) => setCard('cvv', e.target.value.replace(/\D/g, ''))}
                  placeholder="123"
                />
              </Field>

            </div>
          )}

        </RadioCard>
      ))}

    </div>
  );
}