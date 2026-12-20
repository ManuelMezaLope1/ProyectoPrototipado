
import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Tag, CalendarDays, Percent, Power } from "lucide-react";
import type { TipoPromocionInterfaz, PromocionInterfaz, DetallesPromocion } from "../../../../servicios/promociones/interfaz/PromocionInterfaz";
import Modal from "../variables/Modal";
import { actualizarEstadoPromocion, eliminarPromocionApi, obtenerPromociones, obtenerTipoPromociones, registrarPromocion } from "../../../../servicios/promociones/PromocionServicio";
import Swal from "sweetalert2";
import type { CategoriaInterfaz } from "../../../../servicios/categorias/interfaz/CategoriaInterfaz";
import type { ColeccionInterfaz } from "../../../../servicios/colecciones/interfaz/ColeccionInterfaz";
import type { ProductoCompleto } from "../../../../servicios/productos/interfaz/ProductoInterfaz";
import { obtenerCategorias } from "../../../../servicios/categorias/CategoriaServicio";
import { obtenerColeccion } from "../../../../servicios/colecciones/ColeccionServicio";
import { obtenerProductos } from "../../../../servicios/productos/ProductoServicio";
import { Cargando } from "../../../../componentes/extra/Cargando";


/*const PROMOCIONES_INICIALES: Promocion[] = [
  {
    id: 1,
    nombre: "Black Friday",
    tipo: "general",
    descuento: 30,
    objetivo: "Todos los productos",
    fechaInicio: "2026-11-20",
    fechaFin: "2026-11-30",
    activa: true,
  },
  {
    id: 2,
    nombre: "Especial Sara",
    tipo: "categoria",
    descuento: 15,
    objetivo: "Ropa de mujer",
    fechaInicio: "2026-11-01",
    fechaFin: "2026-11-30",
    activa: true,
  },
  {
    id: 3,
    nombre: "Nueva temporada",
    tipo: "producto",
    descuento: 20,
    objetivo: "Blazer estructurado",
    fechaInicio: "2026-12-01",
    fechaFin: "2026-12-15",
    activa: false,
  },
];*/

export default function PromocionesDashboard() {
  const [promociones, setPromociones] = useState<PromocionInterfaz[]>([]);
  const [promo, setPromo] = useState<DetallesPromocion[]>([]);
  const [abrirModal, setAbrirModal] = useState(false);

  const [nombre, setNombre] = useState<string | "">("");
  const [tipoPromocionId, setTipoPromocionId] = useState<number | null>(null);
  const [descuento, setDescuento] = useState<string | "">("");
  const [fechaInicio, setFechaInicio] = useState<string | null>(null);
  const [fechaFin, setFechaFin] = useState<string | null>(null);

  const [tipoPromociones, setTipoPromociones] = useState<TipoPromocionInterfaz[]>([]);
  const [categoriaId, setCategoriaId] = useState<number | null>(null);
  const [categorias, setCategorias] = useState<CategoriaInterfaz[]>([]);
  const [coleccionId, setColeccionId] = useState<number | null>(null);
  const [colecciones, setColecciones] = useState<ColeccionInterfaz[]>([]);
  const [productoIds, setProductoIds] = useState<number[]>([]);
  const [productos, setProductos] = useState<ProductoCompleto[]>([]);

  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setCargando(true);
        const [dataTipoPromocion, dataCategorias, dataColecciones, dataProductos, dataPromociones] = await Promise.all([
          obtenerTipoPromociones(),
          obtenerCategorias(),
          obtenerColeccion(),
          obtenerProductos(),
          obtenerPromociones()
        ]);

        setTipoPromociones(dataTipoPromocion);
        setCategorias(dataCategorias);
        setColecciones(dataColecciones);
        setProductos(dataProductos);
        setPromo(dataPromociones);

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

  const eliminarPromocion = (id: number) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Deseas eliminar esta promoción?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarPromocionApi(id);

          setPromo(prev =>
            prev.filter(cat => cat.ID !== id)
          );

          if (id === id) {
            limpiarFormulario();
          }

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se eliminó la promoción.",
            timer: 1000,
            showConfirmButton: false
          });
        } catch (error) {
          console.error(error);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            text: error instanceof Error
              ? error.message
              : 'No se pudo eliminar la promoción.',
          });
        }
      }
    });
  };

  const limpiarFormulario = () => {
    setNombre('');
    setDescuento('');
    setTipoPromocionId(null)
    setFechaInicio(null)
    setFechaFin(null);
  }

  const nombreExiste = promociones.some(
    (prom) =>
      prom.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
  )

  const guardarPromocion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre.trim() || !descuento.trim() || fechaInicio === null || fechaFin === null || fechaInicio === "" || fechaFin === "") {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Complete todos los campos."
      });
      return;
    }

    if ((coleccionId === null || undefined) && (categoriaId === null || undefined) && productoIds.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Elija un tipo de promoción."
      });
      return;
    } else if ((coleccionId !== null || undefined) && productoIds.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Elija un solo tipo de promoción."
      });
      return;
    } else if ((categoriaId !== null || undefined) && productoIds.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Elija un solo tipo de promoción."
      });
      return;
    } else if ((coleccionId !== null || undefined) && (categoriaId !== null || undefined)) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Elija un solo tipo de promoción."
      });
      return;
    }

    if (nombreExiste) {
      Swal.fire({
        title: "Promoción duplicada",
        text: "Ya existe una promoción con ese nombre.",
        icon: "warning",
      });
      return;
    } else {
      setGuardando(true);

      try {
        const datos = {
          nombre: nombre.trim(),
          descuento: descuento.trim(),
          tipoPromocionId,
          fechaInicio: fechaInicio.trim(),
          fechaFin: fechaFin.trim(),
          coleccionId: coleccionId,
          categoriaId: categoriaId,
          productoIds: productoIds
        };

        const nuevaPromocion = await registrarPromocion(datos);

        setPromociones(prev => [...prev, nuevaPromocion]);

        Swal.fire({
          title: "¡Felicidades!",
          icon: "success",
          text: "Se registró la nueva promoción.",
          timer: 1200,
          showConfirmButton: false
        });

        limpiarFormulario();
        setAbrirModal(false);

      } catch (error) {
        Swal.fire({
          title: "Oops...",
          icon: "error",
          text: error instanceof Error
            ? error.message
            : "No se pudo registrar la colección."
        });
      } finally {
        setGuardando(false);
      }
    }
  }

  const editarPromocion = () => {
    Swal.fire({
      title: "Alto",
      icon: "info",
      text: "Función en progreso.",
    });
  }

  const actualizarEstado = (id: number, estadoPromocion: string) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Desea iniciar esta promoción?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const estado: "Activa" | "En Espera" =
            estadoPromocion === "Activa"
              ? "En Espera"
              : "Activa";

          console.log(estado)

          await actualizarEstadoPromocion(id, {
            estadoPromocion: estado
          });

          setPromo(prev =>
            prev.filter(cat => cat.ID !== id)
          );

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se actualizó el estado de la promoción.",
            timer: 1000,
            showConfirmButton: false
          });
        } catch (error) {
          console.error(error);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            text: error instanceof Error
              ? error.message
              : 'No se pudo actualizar la promoción.',
          });
        }
      }
    });
  }

  return (
    <>
      {cargando ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando promociones..." />
        </div>
      ) : (
        <>
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="mt-3 text-3xl">Promociones</h1>
                <p className="mt-2 text-sm text-sara-stone">
                  Administra los descuentos y promociones de tu tienda.
                </p>
              </div>

              <button onClick={() => setAbrirModal(true)} className="btn-agregar justify-center">
                <Plus size={17} />
                Nueva promoción
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="border border-sara-line bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-sara-stone">
                    Total promociones
                  </p>
                  <Tag size={20} className="text-sara-brown" />
                </div>
                <h2 className="mt-3 text-3xl">{promo.length}</h2>
              </div>

              <div className="border border-sara-line bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-sara-stone">
                    Promociones activas
                  </p>
                  <Percent size={20} className="text-sara-brown" />
                </div>
                <h2 className="mt-3 text-3xl">{promo.filter((p) => p.estadoPromocion === "Activa").length}</h2>
              </div>

              <div className="border border-sara-line bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-sara-stone">
                    Promociones en espera
                  </p>
                  <CalendarDays size={20} className="text-sara-brown" />
                </div>
                <h2 className="mt-3 text-3xl">{promo.filter((p) => p.estadoPromocion === "En Espera").length}</h2>
              </div>
            </div>

            {/* Listado */}
            <div className="border border-sara-line bg-white">
              <div className="border-b border-sara-line px-6 py-5">
                <h2 className="text-xl">Listado de promociones</h2>
                <p className="mt-1 text-sm text-sara-stone">
                  Gestiona las promociones disponibles en tu tienda.
                </p>
              </div>

              {promo.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <Tag size={36} className="mx-auto text-sara-stone" />
                  <h3 className="mt-4 text-lg">Sin promociones</h3>
                  <p className="mt-2 text-sm text-sara-stone">
                    Todavía no has registrado ninguna promoción.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-sara-line">
                  {promo.map((promocion) => {
                    return (
                      <div key={promocion.ID} className="flex flex-col justify-between gap-5 p-5 transition hover:bg-sara-cream/40 md:flex-row md:items-center">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-sara-sand">
                            <Tag size={21} className="text-sara-brown" />
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-semibold text-sara-ink">
                                {promocion.nombre}
                              </h3>

                              <span
                                className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${promocion.estadoPromocion === "Activa"
                                  ? "bg-green-100 text-green-700"
                                  : promocion.estadoPromocion === "Programada"
                                    ? "bg-blue-100 text-blue-700"
                                    : promocion.estadoPromocion === "Vencida"
                                      ? "bg-red-100 text-red-700"
                                      : "bg-gray-100 text-gray-600"
                                  }`}
                              >
                                {promocion.estadoPromocion}
                              </span>
                            </div>

                            <p className="mt-2 text-xs text-sara-stone">
                              {promocion.fechaInicio} — {promocion.fechaFin}
                            </p>
                          </div>
                        </div>

                        {/* Descuento y acciones */}
                        <div className="flex items-center justify-between gap-4 md:justify-end">
                          <div className="text-left md:text-right">
                            <p className="text-2xl font-semibold text-sara-brown">
                              {promocion.descuento}%
                            </p>
                            <p className="text-xs text-sara-stone">
                              de descuento
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <button onClick={() => actualizarEstado(promocion.ID, promocion.estadoPromocion ?? '')} className="border border-sara-line p-2 text-sara-stone transition hover:bg-sara-sand hover:text-sara-ink cursor-pointer" title="Activar / desactivar">
                              <Power size={17} />
                            </button>

                            <button onClick={() => editarPromocion()} className="btn-editar flex w-auto items-center gap-2">
                              <Pencil size={15} /> Editar
                            </button>

                            <button onClick={() => eliminarPromocion(promocion.ID)} className="border border-red-200 p-2 text-red-600 transition hover:bg-red-50 cursor-pointer" title="Eliminar">
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <Modal maxWidth="max-w-xl" abierto={abrirModal} onCerrar={() => { setAbrirModal(false) }} titulo="Registrar promoción">
              <form onSubmit={guardarPromocion} className="space-y-4">
                <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                      Nombre de la promoción
                    </label>
                    <input className="input" onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Black Friday" />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                      Tipo de promoción
                    </label>
                    <select className="select w-full" value={tipoPromocionId ?? ''}
                      onChange={(e) =>
                        setTipoPromocionId(e.target.value === null ? null : Number(e.target.value))
                      }
                      required>
                      <option value="">Selecciona un tipo de promoción</option>
                      {tipoPromociones.map((tp) => (
                        <option key={tp.id} value={tp.id}>
                          {tp.nombre}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                      Porcentaje de descuento
                    </label>
                    <div className="relative">
                      <input type="number" min="1" max="100" className="input pr-12" placeholder="20" onChange={(e) => setDescuento(e.target.value)} />
                      <span className="absolute right-4 top-2 text-sara-stone">
                        %
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                        Fecha de inicio
                      </label>
                      <input type="date" className="input" onChange={(e) => setFechaInicio(e.target.value)} />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                        Fecha de finalización
                      </label>
                      <input type="date" min={fechaInicio || undefined} className="input" onChange={(e) => setFechaFin(e.target.value)} />
                    </div>
                  </div>
                </div>

                {tipoPromocionId === 2 && (
                  <div>
                    <label className="mb-3 mt-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                      Categoria
                    </label>

                    <div className="flex items-center justify-center flex-wrap gap-2">
                      {categorias.map((cat) => (
                        <button key={cat.id} type="button" onClick={() => setCategoriaId((prev) => prev === cat.id ? null : cat.id)}
                          className={`border px-4 py-2 text-sm transition ${categoriaId === cat.id
                            ? "border-sara-ink bg-sara-ink text-white"
                            : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                            }`}>
                          {cat.nombre}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {tipoPromocionId === 3 && (
                  <div>
                    <label className="mb-3 block block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                      Productos
                    </label>

                    <div className="flex items-center justify-center flex-wrap gap-2">
                      {productos.map((pro) => (
                        <button key={pro.id} type="button" disabled={pro.id === undefined}
                          onClick={() => {
                            if (pro.id === undefined) return;

                            setProductoIds((prev) =>
                              prev.includes(pro.id!)
                                ? prev.filter((id) => id !== pro.id)
                                : [...prev, pro.id!]
                            );
                          }}
                          className={`flex h-10 min-w-10 items-center justify-center border px-3 text-sm transition ${productoIds.includes(pro.id ?? -1)
                            ? "border-sara-ink bg-sara-ink text-white"
                            : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                            }`}>
                          {pro.nombre}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {tipoPromocionId === 1 && (
                  <div>
                    <label className="mb-3 mt-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                      Colección
                    </label>

                    <div className="flex items-center justify-center flex-wrap gap-2">
                      {colecciones.map((col) => (
                        <button key={col.id} type="button" onClick={() => setColeccionId((prev) => prev === col.id ? null : col.id)}
                          className={`border px-4 py-2 text-sm transition ${coleccionId === col.id
                            ? "border-sara-ink bg-sara-ink text-white"
                            : "border-sara-line bg-white text-sara-stone hover:border-sara-ink"
                            }`}>
                          {col.titulo}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3 border-t border-sara-line pt-5">
                  <button type="button"
                    onClick={() => { setAbrirModal(false) }} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                    Cancelar
                  </button>

                  <button type="submit" className="rounded-lg bg-sara-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-sara-brown">
                    Guardar Promoción
                  </button>
                </div>
              </form>
            </Modal>
          </div>
        </>
      )}
    </>
  );
}