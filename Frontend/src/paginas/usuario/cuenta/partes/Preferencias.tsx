import { useEffect, useState } from 'react';
import TituloPanel from '../variables/TituloPanel';
import type { TallaInterfaz } from '../../../../servicios/tallas/interfaz/TallaInterfaz';
import type { ColorInterfaz } from '../../../../servicios/colores/interfaz/ColorInterfaz';
import { obtenerColores } from '../../../../servicios/colores/ColorServicio';
import { obtenerTallasPorTipo } from '../../../../servicios/tallas/TallaServicio';
import { Shirt, SportShoe } from 'lucide-react';
import Swal from 'sweetalert2';
import { obtenerPreferenciaColor, obtenerPreferenciaTalla, registrarPreferenciaColor, registrarPreferenciaTalla } from '../../../../servicios/preferencias/PreferenciaServicio';
import { obtenerPerfil } from '../../../../servicios/auth/UsuarioServicio';
import { Cargando } from '../../../../componentes/extra/Cargando';

type Seccion = "ropa" | "calzado";

const opciones = [
  {
    id: "ropa",
    nombre: "Ropa",
    icono: Shirt,
    descripcion: "Tallas de Ropa disponible.",
  },
  {
    id: "calzado",
    nombre: "Calzado",
    icono: SportShoe,
    descripcion: "Tallas de Calzado disponible.",
  }
] as const;

export default function Preferences() {
  const [seccion, setSeccion] = useState<Seccion>("ropa");
  const [cargando, setCargando] = useState(true);

  const [usuario, setUsuario] = useState<any>(null);
  const [tallasRopa, setTallasRopa] = useState<TallaInterfaz[]>([]);
  const [tallasCalzado, setTallasCalzado] = useState<TallaInterfaz[]>([]);
  const [colores, setColores] = useState<ColorInterfaz[]>([]);

  const [tallaIds, setTallaIds] = useState<number[]>([]);
  const [colorIds, setColorIds] = useState<number[]>([]);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setCargando(true);
        const [dataUsuario, dataColores, dataRopa, dataCalzado] = await Promise.all([
          obtenerPerfil(),
          obtenerColores(),
          obtenerTallasPorTipo("Ropa"),
          obtenerTallasPorTipo("Calzado"),
        ]);

        setUsuario(dataUsuario);
        setColores(dataColores);
        setTallasRopa(dataRopa);
        setTallasCalzado(dataCalzado);

        const dataTallasIds = await obtenerPreferenciaTalla(dataUsuario?.id);
        const dataColoresIds = await obtenerPreferenciaColor(dataUsuario?.id);

        setTallaIds(dataTallasIds.map((item) => item.tallaId));
        setColorIds(dataColoresIds.map((item) => item.colorId)); console.log(dataColoresIds);
        
        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, []);

  const guardarPreferencia = async () => {
    if (tallaIds.length === 0 || colorIds.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Seleccione sus preferencias."
      });
      return;
    }
    console.log(tallaIds)
    console.log(colorIds)

    try {
      const datosTallas = tallaIds.map((tallaId) => ({
        usuarioId: usuario?.id,
        tallaId: tallaId
      }));

      const datosColores = colorIds.map((colorId) => ({
        usuarioId: usuario?.id,
        colorId: colorId
      }));

      const tallas = await registrarPreferenciaTalla(datosTallas);
      console.log(tallas)

      const colores = await registrarPreferenciaColor(datosColores);
      console.log(colores)

      Swal.fire({
        title: "¡Felicidades!",
        icon: "success",
        text: "Se registraron las preferencias.",
        timer: 1200,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: error instanceof Error
          ? error.message
          : "No se pudo registrar el producto."
      });
    }
  }

  return (
    <>
      {cargando ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando preferencias..." />
        </div>
      ) : (
        <div>
          <TituloPanel eyebrow="A tu medida" title="Preferencias" />

          <section className="mt-10" aria-label="Tallas habituales">
            <h3 className="text-3xl">Mis tallas habituales</h3>
            <p className="mt-2 text-[12px] text-sara-stone">Las usaremos para recomendarte prendas.</p>
            <br />
            <div>
              <div className="flex flex-wrap gap-3 border-b border-sara-line pb-4">
                {opciones.map((opcion) => {
                  const Icon = opcion.icono;
                  const activo = seccion === opcion.id;

                  return (
                    <button key={opcion.id} onClick={() => setSeccion(opcion.id)} type="button"
                      className={`flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${activo
                        ? "bg-sara-ink text-white"
                        : "border border-sara-line text-sara-stone hover:bg-sara-sand"
                        }`}>
                      <Icon size={17} />
                      {opcion.nombre}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {seccion === "ropa" ? (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {tallasRopa.map((talla) => (
                    <button key={talla.id} type="button" type="button"
                      onClick={() =>
                        setTallaIds((prev) =>
                          prev.includes(talla.id)
                            ? prev.filter((id) => id !== talla.id)
                            : [...prev, talla.id]
                        )
                      }
                      className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${tallaIds.includes(talla.id)
                        ? "border-sara-ink bg-sara-ink text-white"
                        : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                        }`}>
                      {talla.talla}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {tallasCalzado.map((talla) => (
                    <button key={talla.id} type="button"
                      onClick={() =>
                        setTallaIds((prev) =>
                          prev.includes(talla.id)
                            ? prev.filter((id) => id !== talla.id)
                            : [...prev, talla.id]
                        )
                      }
                      className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${tallaIds.includes(talla.id)
                        ? "border-sara-ink bg-sara-ink text-white"
                        : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                        }`}>
                      {talla.talla}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="mt-10" aria-label="Tallas habituales">
            <h3 className="text-3xl">Mis colores habituales</h3>
            <p className="mt-2 text-[12px] text-sara-stone">Las usaremos para recomendarte prendas.</p>
            <br />
            <div className="mt-5 flex flex-wrap items-center justify-first gap-4">
              {colores.map((cid) => (
                <div key={`color-${cid.id}`} className="m-1 flex flex-col items-center">
                  <button type="button"
                    onClick={() =>
                      setColorIds((prev) =>
                        prev.includes(cid.id)
                          ? prev.filter((id) => id !== cid.id)
                          : [...prev, cid.id]
                      )
                    }
                    className={`flex h-[46px] w-[46px] items-center justify-center rounded-full border ${colorIds.includes(cid.id)
                      ? "border-sara-ink"
                      : "border-transparent"
                      }`}>
                    <span className="h-[34px] w-[34px] rounded-full border border-sara-line" style={{ backgroundColor: cid.hex }} />
                  </button>

                  <span>{cid.nombre}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12 border-t border-sara-line pt-10" aria-label="Notificaciones">
            <h3 className="text-3xl">Avisos sobre mis pedidos</h3>
            <div className="mt-6 space-y-4 text-[13px]">
              <label className="flex cursor-pointer items-center gap-3">
                <input type="checkbox" className="h-4 w-4 accent-black" />
                Recibir avisos por correo
              </label>
              <label className="flex cursor-pointer items-center gap-3">
                <input type="checkbox" className="h-4 w-4 accent-black" />
                Recibir avisos por WhatsApp
              </label>
            </div>
          </section>

          <div className="mt-10 flex items-center gap-5">
            <button type="button" onClick={guardarPreferencia} className="btn-primary">
              Guardar preferencias
            </button>
          </div>
        </div>
      )}
    </>
  );
}