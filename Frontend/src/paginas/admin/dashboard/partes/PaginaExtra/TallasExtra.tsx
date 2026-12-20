
import { useEffect, useState, type FormEvent } from "react";
import type { TallaInterfaz } from "../../../../../servicios/tallas/interfaz/TallaInterfaz";
import { actualizarTalla, eliminarTallaApi, obtenerTallas, obtenerTallasPorTipo, registrarTalla } from "../../../../../servicios/tallas/TallaServicio";
import Swal from "sweetalert2";
import { Shirt, SportShoe } from "lucide-react";
import { Cargando } from "../../../../../componentes/extra/Cargando";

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

export default function TallasExtra() {
  const [seccion, setSeccion] = useState<Seccion>("ropa");

  const [tallas, setTallas] = useState<TallaInterfaz[]>([]);
  const [tallasRopa, setTallasRopa] = useState<TallaInterfaz[]>([]);
  const [tallasCalzado, setTallasCalzado] = useState<TallaInterfaz[]>([]);
  const [talla, setTalla] = useState('');
  const [tipoTalla, setTipoTalla] = useState('');
  const [id, setId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setLoading(true);

        const datosRopa = await obtenerTallasPorTipo("Ropa");
        setTallasRopa(datosRopa);

        const datosCalzado = await obtenerTallasPorTipo("Calzado");
        setTallasCalzado(datosCalzado);

        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    cargarDatos();
  }, []);

  const limpiarFormulario = () => {
    setTalla('');
    setTipoTalla('');
    setId(null);
  };

  const guardarTalla = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!talla.trim() || !tipoTalla.trim()) return;

    const tituloExiste = tallasRopa.some(
      (col) =>
        col.talla.trim().toLowerCase() === talla.trim().toLowerCase()
    ) || tallasCalzado.some(
      (col) =>
        col.talla.trim().toLowerCase() === talla.trim().toLowerCase()
    );


    try {
      if (id !== null) {
        const tallaActualizada = await actualizarTalla(id, {
          talla: talla.trim(),
          tipo_talla: tipoTalla.trim(),
        });

        setTallasRopa(prev =>
          prev.map(cat =>
            cat.id === id ? tallaActualizada : cat
          )
        );

        setTallasCalzado(prev =>
          prev.map(cat =>
            cat.id === id ? tallaActualizada : cat
          )
        );

        Swal.fire({
          title: "Felicidades",
          icon: "success",
          text: "Se actualizó la talla.",
          timer: 1000
        });
      } else {
        if (tituloExiste) {
          Swal.fire({
            title: "Colección duplicada",
            text: "Ya existe una talla con esa medida.",
            icon: "warning",
          });
          return;
        } else {
          const nuevaTalla = await registrarTalla({
            talla: talla.trim(),
            tipo_talla: tipoTalla.trim(),
          });

          setTallasRopa(prev => [...prev, nuevaTalla]);

          setTallasCalzado(prev => [...prev, nuevaTalla]);

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se registró una nueva talla.",
            timer: 1000
          });
        }
      }

      limpiarFormulario();
    } catch (error) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al registrar la talla:" + error,
        timer: 1000
      });

      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo registrar la talla.'
      );
    } finally {
      setGuardando(false);
    }

  };

  const editarTalla = (tal: TallaInterfaz) => {
    setTalla(tal.talla);
    setTipoTalla(tal.tipo_talla);
    setId(tal.id);
  };

  const eliminarTalla = (id: number) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Deseas eliminar esta talla?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarTallaApi(id);

          setTallas(prev =>
            prev.filter(cat => cat.id !== id)
          );

          if (id === id) {
            limpiarFormulario();
          }

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se eliminó la talla.",
            timer: 1000
          });
        } catch (error) {
          console.error(error);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            text: error instanceof Error
              ? error.message
              : 'No se pudo eliminar la talla.',
          });
        }
      }
    });
  };

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando tallas..." />
        </div>
      ) : (
        <>
          <div className="space-y-6">

            <div>
              <h2 className="text-2xl">Tallas disponibles</h2>
              <p className="mt-1 text-sm text-sara-stone">
                Administra las tallas que podrán asignarse a los productos.
              </p>
            </div>

            <form onSubmit={guardarTalla} className="flex flex-wrap gap-3 border border-sara-line bg-white p-6">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase">
                  Talla
                </label>

                <input className="input max-w-xs" value={talla} onChange={(e) => setTalla(e.target.value)} placeholder="Ej. XXL o 42" required />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase">
                  Tipo
                </label>

                <select className="input h-11 w-full cursor-pointer appearance-none rounded-lg border border-sara-line bg-white px-4 text-sm text-sara-ink outline-none transition-all focus:border-sara-ink focus:ring-2 focus:ring-sara-ink/10" value={tipoTalla} onChange={(e) => setTipoTalla(e.target.value)} required>
                  <option value="" disabled>
                    Seleccione un tipo
                  </option>
                  <option value="Ropa">Ropa</option>
                  <option value="Calzado">Calzado</option>
                </select>

                <p className="mt-1.5 text-xs text-sara-stone">
                  Selecciona la categoría a la que pertenece la talla.
                </p>
              </div>

              <div className="flex items-end gap-2">
                <button className="btn-primary flex-1 cursor-pointer disabled:opacity-50" type="submit">
                  {guardando
                    ? 'Guardando...'
                    : id
                      ? 'Guardar talla'
                      : 'Agregar'}
                </button>

                {id && (
                  <button type="button" onClick={limpiarFormulario} className="btn-outline">
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            <div className="border border-sara-line bg-white p-6">
              <div className="mb-5 flex justify-between">
                <h3 className="text-lg">Listado de tallas</h3>
                <span className="text-sm text-sara-stone">
                  {seccion === "ropa" ? (
                    tallasRopa.length
                  ) : (
                    tallasCalzado.length
                  )} tallas
                </span>
              </div>

              <div className="flex flex-wrap gap-3 border-b border-sara-line pb-4">
                {opciones.map((opcion) => {
                  const Icon = opcion.icono;
                  const activo = seccion === opcion.id;

                  return (
                    <button key={opcion.id} onClick={() => setSeccion(opcion.id)}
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

              <div>
                {seccion === "ropa" && (
                  <div className="flex flex-wrap gap-3">
                    {loading ? (
                      <div className="flex flex-col items-center justify-center gap-3 py-14">
                        <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-sara-line border-t-sara-ink" />
                        <p className="text-sm font-medium text-sara-stone">
                          Cargando tallas...
                        </p>
                        <span className="text-xs text-sara-stone/70">
                          Estamos preparando la información
                        </span>
                      </div>
                    ) : tallasRopa.length === 0 ? (
                      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sara-cream">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-sara-stone" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6M9 16h3" />
                          </svg>
                        </div>

                        <h3 className="text-sm font-semibold text-sara-ink">
                          No hay tallas registrados
                        </h3>

                        <p className="mt-1 max-w-xs text-sm leading-relaxed text-sara-stone">
                          Todavía no tienes colores disponibles. Los colores que registres
                          aparecerán aquí.
                        </p>
                      </div>
                    ) : (
                      tallasRopa.map((talla) => (
                        <div key={talla.id} className="flex items-center gap-3 border border-sara-line px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sara-cream">
                              <span className="text-sm font-semibold text-sara-ink">
                                {talla.talla}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-sara-ink">
                                Talla {talla.talla}
                              </p>

                              <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${talla.tipo_talla === "Ropa"
                                ? "bg-[#F3EDE5] text-[#92765C]"
                                : "bg-[#EAECEF] text-[#596579]"
                                }`}>
                                {talla.tipo_talla === "Ropa" ? "Ropa" : "Calzado"}
                              </span>
                            </div>
                          </div>

                          <button onClick={() => editarTalla(talla)} className="text-xs text-sara-brown hover:underline">
                            Editar
                          </button>

                          <button onClick={() => eliminarTalla(talla.id)} className="text-xs text-red-600 hover:underline">
                            ×
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {seccion === "calzado" && (
                  <div className="flex flex-wrap gap-3">
                    {loading ? (
                      <div className="flex flex-col items-center justify-center gap-3 py-14">
                        <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-sara-line border-t-sara-ink" />
                        <p className="text-sm font-medium text-sara-stone">
                          Cargando tallas...
                        </p>
                        <span className="text-xs text-sara-stone/70">
                          Estamos preparando la información
                        </span>
                      </div>
                    ) : tallasCalzado.length === 0 ? (
                      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sara-cream">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-sara-stone" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6M9 16h3" />
                          </svg>
                        </div>

                        <h3 className="text-sm font-semibold text-sara-ink">
                          No hay tallas registrados
                        </h3>

                        <p className="mt-1 max-w-xs text-sm leading-relaxed text-sara-stone">
                          Todavía no tienes colores disponibles. Los colores que registres
                          aparecerán aquí.
                        </p>
                      </div>
                    ) : (
                      tallasCalzado.map((talla) => (
                        <div key={talla.id} className="flex items-center gap-3 border border-sara-line px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sara-cream">
                              <span className="text-sm font-semibold text-sara-ink">
                                {talla.talla}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-sara-ink">
                                Talla {talla.talla}
                              </p>

                              <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${talla.tipo_talla === "Ropa"
                                ? "bg-[#F3EDE5] text-[#92765C]"
                                : "bg-[#EAECEF] text-[#596579]"
                                }`}>
                                {talla.tipo_talla === "Ropa" ? "Ropa" : "Calzado"}
                              </span>
                            </div>
                          </div>

                          <button onClick={() => editarTalla(talla)} className="text-xs text-sara-brown hover:underline">
                            Editar
                          </button>

                          <button onClick={() => eliminarTalla(talla.id)} className="text-xs text-red-600 hover:underline">
                            ×
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}