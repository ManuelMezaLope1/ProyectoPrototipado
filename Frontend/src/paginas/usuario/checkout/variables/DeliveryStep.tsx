import { useEffect, useState } from "react";
import { DISTRICTS, SHIPPING } from "../../../../data/DatosCuenta";
import { STORE_INFO } from "../../../../data/site";
import { formatPrice } from "../../catalogo/variable/ProductVariable";
import { MAP_ADDRESS } from "../../nosotros/variables/NosVariable";
import RadioCard from "./RadioCard";
import type { DireccionCompleta } from "../../../../servicios/direcciones/interfaz/DireccionInterfaz";
import { obtenerDirecciones } from "../../../../servicios/direcciones/DireccionServicio";
import { obtenerPerfil } from "../../../../servicios/auth/UsuarioServicio";
import Field from "../../../../data/Field";

interface Componentes {
  delivery: any, setDelivery: any, onContinue: any
}

export default function DeliveryStep({ delivery, setDelivery, onContinue }: Componentes) {
  const [direcciones, setDirecciones] = useState<DireccionCompleta[]>([]);
  const [usuarioId, setUsuarioId] = useState<any | null>(null);

  useEffect(() => {
    async function cargarDatos() {
      try {
        const dataUsuario = await obtenerPerfil();
        setUsuarioId(dataUsuario?.id);

        const [dataDirecciones] = await Promise.all([
          obtenerDirecciones()
        ]);

        setDirecciones(dataDirecciones);
      } catch (error) {
        console.error("Error al cargar datos:", error);
        setDirecciones([]);
      }
    }

    cargarDatos();
  }, []);

  return (
    <div className="space-y-4">
      <RadioCard name="delivery" checked={delivery.tipo === 'tienda'} onChange={() => setDelivery((d) => ({ ...d, tipo: 'tienda', direccion: 'Av. Tomás Valle 120, Independencia, Lima, Perú' }))}
        title="Retiro en tienda" subtitle={`${MAP_ADDRESS} · ${STORE_INFO.hours} · ${SHIPPING.pickupEta}`} right="Gratis"
      />


      <RadioCard
        name="delivery"
        checked={delivery.tipo === 'domicilio'}
        onChange={() =>
          setDelivery((d) => ({
            ...d,
            tipo: 'domicilio',
            direccion: '',
          }))
        }
        title="Envío a domicilio"
        subtitle={`Lima y Callao · ${SHIPPING.homeEta} · Gratis desde ${formatPrice(SHIPPING.freeFrom)} (simulado)`}
        right={formatPrice(SHIPPING.homeBase)}
      >
        <div className="space-y-2">
          {direcciones.map((d) => {
            const direccionCompleta = `${d.direccion}, ${d.distrito}, Lima, Perú`;

            return (
              <label key={d.id}
                className={`flex cursor-pointer items-start gap-3 border px-3 py-3 transition-colors ${delivery.direccion === direccionCompleta
                  ? 'border-sara-ink'
                  : 'border-sara-line hover:border-sara-ink/50'
                  }`}>
                <input type="radio" name="direccion" value={direccionCompleta} checked={delivery.direccion === direccionCompleta}
                  onChange={() =>
                    setDelivery((prev) => ({
                      ...prev,
                      direccion: direccionCompleta,
                    }))
                  }
                  className="mt-1 h-3.5 w-3.5 shrink-0 accent-black" />

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold">
                    {d.nombre}
                  </p>

                  <p className="mt-1 text-[11px] text-sara-stone">
                    {direccionCompleta}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </RadioCard>


      <button type="button" onClick={onContinue} className="btn-primary mt-2">
        Continuar a pago
      </button>
    </div>
  );
}