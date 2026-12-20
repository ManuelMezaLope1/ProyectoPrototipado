
import { useEffect, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, X, CheckCircle, CircleX } from "lucide-react";
import type { ImagenInterfaz } from "../../../../../servicios/imagenes/interfaz/ImagenInterfaz";
import { obtenerImagenes } from "../../../../../servicios/imagenes/ImagenServicio";
import Modal from "../../variables/Modal";
import type { ColeccionInterfaz } from "../../../../../servicios/colecciones/interfaz/ColeccionInterfaz";
import Swal from "sweetalert2";
import { registrarColeccion, obtenerColeccion, actualizarColeccionApi, eliminarColeccionApi } from "../../../../../servicios/colecciones/ColeccionServicio";
import { Cargando } from "../../../../../componentes/extra/Cargando";

export default function ColeccionesExtra() {
  const [colecciones, setColecciones] = useState<ColeccionInterfaz[]>([]);

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagenId, setImagenId] = useState<number | null>(null);
  const [principal, setPrincipal] = useState("");
  const [id, setId] = useState<number | null>(null);
  const [imagenes, setImagenes] = useState<ImagenInterfaz[]>([]);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalAbiertoEdicion, setModalAbiertoEdicion] = useState(false);

  const [guardando, setGuardando] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setLoading(true);
        const [dataImagenes, dataColecciones] = await Promise.all([
          obtenerImagenes(),
          obtenerColeccion()
        ]);

        setImagenes(dataImagenes);
        setColecciones(dataColecciones);

        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    }

    cargarDatos();
  }, []);

  const limpiarFormulario = () => {
    setTitulo('');
    setDescripcion('');
    setImagenId(null)
    setPrincipal('')
    setId(null);
  };

  const tituloExiste = colecciones.some(
    (col) =>
      col.titulo.trim().toLowerCase() === titulo.trim().toLowerCase()
  )

  const guardarColeccion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!titulo.trim() || !descripcion.trim() || imagenId === null) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Completa los campos y selecciona una imagen."
      });
      return;
    }

    if (tituloExiste) {
      Swal.fire({
        title: "Colección duplicada",
        text: "Ya existe título con ese nombre.",
        icon: "warning",
      });
      return;
    } else {
      setGuardando(true);

      try {
        const datos = {
          titulo: titulo.trim(),
          descripcion: descripcion.trim(),
          imagenId,
          principal: principal.trim()
        };

        const nuevaColeccion = await registrarColeccion(datos);

        setColecciones(prev => [...prev, nuevaColeccion]);

        Swal.fire({
          title: "¡Felicidades!",
          icon: "success",
          text: "Se registró la nueva colección.",
          timer: 1200,
          showConfirmButton: false
        });

        limpiarFormulario();
        setModalAbierto(false);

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
  };

  const editarColeccion = (coleccion: ColeccionInterfaz) => {
    setTitulo(coleccion.titulo);
    setDescripcion(coleccion.descripcion);
    setImagenId(coleccion.imagen?.id);
    setId(coleccion.id);
    setPrincipal(coleccion.principal);
  };

  const actualizarColeccion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!titulo.trim() || !descripcion.trim()) return;

    setGuardando(true);

    try {
      if (imagenId !== null && id !== null) {
        const coleccionActualizada = await actualizarColeccionApi(id, {
          titulo: titulo.trim(),
          descripcion: descripcion.trim(),
          imagenId,
          principal: principal.trim()
        });

        setColecciones(prev =>
          prev.map(col =>
            col.id === id ? coleccionActualizada : col
          )
        );

        Swal.fire({
          title: "Felicidades",
          icon: "success",
          text: "Se actualizó la colección.",
          timer: 1000
        });

        setModalAbiertoEdicion(false);
      }

    } catch (error) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al actualizar la colección:" + error,
        timer: 1000
      });

      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar la colección.'
      );
    } finally {
      setGuardando(false);
    }
  }

  const eliminarColeccion = (id: number) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Deseas eliminar esta colección?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarColeccionApi(id);

          setColecciones(prev =>
            prev.filter(cat => cat.id !== id)
          );

          if (id === id) {
            limpiarFormulario();
          }

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se eliminó la categoria.",
            timer: 1000
          });
        } catch (error) {
          console.error(error);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            text: error instanceof Error
              ? error.message
              : 'No se pudo eliminar la categoría.',
          });
        }
      }
    });
  };

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando colecciones..." />
        </div>
      ) : (
        <>
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl">Colecciones</h2>
                <p className="mt-1 text-sm text-sara-stone">
                  Administra las colecciones destacadas de tu tienda.
                </p>
              </div>

              <button onClick={() => setModalAbierto(true)} className="btn-agregar justify-center">
                <Plus size={17} /> Nueva colección
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {colecciones.map((coleccion) => (
                <div key={coleccion.id} className="overflow-hidden border border-sara-line bg-white">
                  <div className="relative h-48 bg-sara-cream">
                    <img src={coleccion.imagen?.url.startsWith("http")
                      ? coleccion.imagen?.url
                      : `${import.meta.env.VITE_API_URL}${coleccion.imagen?.url}`
                    }
                      alt={coleccion.titulo} className="h-full w-full object-cover" />

                    {coleccion.principal ? (
                      <span className="absolute left-3 top-3 bg-sara-ink px-3 py-1 text-[10px] uppercase tracking-wider text-white">
                        Destacada
                      </span>
                    ) : (
                      <span className="absolute left-3 top-3 bg-sara-ink px-3 py-1 text-[10px] uppercase tracking-wider text-white">

                      </span>
                    )}
                  </div>

                  <div className="space-y-3 p-5">
                    <h3 className="text-xl">{coleccion.titulo}</h3>

                    <p className="min-h-10 text-sm leading-relaxed text-sara-stone">
                      {coleccion.descripcion}
                    </p>

                    <div className="flex gap-2 border-t border-sara-line pt-4">
                      <button className="btn-editar flex items-center justify-center gap-2" onClick={() => { setModalAbiertoEdicion(true); editarColeccion(coleccion) }}>
                        <Pencil size={15} /> Editar
                      </button>

                      <button onClick={() => eliminarColeccion(coleccion.id)} className="flex items-center justify-center border border-red-200 px-4 text-red-600 transition hover:bg-red-50" title="Eliminar colección">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Modal abierto={modalAbierto} onCerrar={() => setModalAbierto(false)} titulo="Registrar producto">
              <div className="text-sm text-slate-600">
                <form onSubmit={guardarColeccion}>
                  <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-auto w-full max-w-xl bg-white shadow-xl">
                      <div className="flex items-center justify-between border-b border-sara-line p-6">
                        <div>
                          <h3 className="text-xl">
                            Nueva Colección
                          </h3>
                          <p className="mt-1 text-xs text-sara-stone">
                            Completa la información de la colección.
                          </p>
                        </div>

                        <button onClick={() => setModalAbierto(false)} className="text-sara-stone hover:text-sara-ink">
                          <X size={21} />
                        </button>
                      </div>

                      <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6">
                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                            Nombre de la colección
                          </label>
                          <input className="input" onChange={(e) => setTitulo(e.target.value)} placeholder="Ej. Nuevos comienzos" />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                            Descripción
                          </label>
                          <textarea className="input min-h-24 resize-y" onChange={(e) => setDescripcion(e.target.value)} placeholder="Describe la colección..." />
                        </div>


                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-ink">
                            Imagen de la colección
                          </label>

                          <div className="h-[400px] overflow-y-auto rounded-xl border border-sara-line bg-white p-3">
                            {imagenes.length === 0 ? (
                              <div className="flex flex-col items-center justify-center py-12 text-center">
                                <p className="text-sm font-medium text-sara-ink">
                                  No hay imágenes registradas
                                </p>
                                <p className="mt-1 text-xs text-sara-stone">
                                  Registra imágenes en el apartado Extra.
                                </p>
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {imagenes.map((img) => (
                                  <button key={img.id} type="button" onClick={() => setImagenId(img.id)} className={`group overflow-hidden rounded-xl border transition-all ${imagenId === img.id
                                    ? "border-sara-ink ring-2 ring-sara-ink/10"
                                    : "border-sara-line hover:border-sara-stone"
                                    }`}>
                                    <div className="relative aspect-[4/3] bg-sara-cream">
                                      <img src={img?.url.startsWith("http")
                                        ? img?.url
                                        : `${import.meta.env.VITE_API_URL}${img?.url}`
                                      }
                                        alt={img.nombre} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />

                                      {imagenId === img.id && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                          <CheckCircle size={42} color="white" />
                                        </div>
                                      )}
                                    </div>

                                    <p className="truncate px-2 py-2 text-xs font-medium text-sara-ink">
                                      {img.nombre}
                                    </p>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {!imagenId && (
                            <p className="mt-2 text-xs text-sara-stone">
                              Selecciona una imagen para tu colección.
                            </p>
                          )}

                          {imagenId !== null && (
                            <button type="button" onClick={() => setImagenId(null)} className="mt-2 text-xs font-medium text-red-500 hover:underline">
                              Quitar imagen seleccionada
                            </button>
                          )}
                        </div>


                        <div>
                          {colecciones.length === 0 ?
                            (
                              <div className="flex">
                                <button type="button" onClick={() => setPrincipal("Si")}
                                  className={`btn-border flex items-center justify-center opacity-0 gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${principal
                                    ? "border-sara-ink bg-sara-ink text-white"
                                    : "border-sara-line bg-white text-sara-stone hover:border-sara-stone"
                                    }`}>
                                  <CheckCircle /> Sí
                                </button>
                              </div>
                            ) : (
                              <div>
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-ink">
                                  ¿Es la colección principal?
                                </label>

                                <div className="grid grid-cols-2 gap-3">
                                  <button type="button" onClick={() => setPrincipal("Si")}
                                    className={`btn-border flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${principal
                                      ? "border-sara-ink bg-sara-ink text-white"
                                      : "border-sara-line bg-white text-sara-stone hover:border-sara-stone"
                                      }`}>
                                    <CheckCircle /> Sí
                                  </button>

                                  <button type="button" onClick={() => setPrincipal("Si")} className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${!principal
                                    ? "border-sara-ink bg-sara-ink text-white"
                                    : "border-sara-line bg-white text-sara-stone hover:border-sara-stone"
                                    }`}>
                                    <CircleX /> No
                                  </button>
                                </div>

                                <p className="mt-2 text-xs text-sara-stone">
                                  La colección principal será la que tenga mayor protagonismo en las páginas.
                                </p>
                              </div>
                            )}
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 border-t border-sara-line p-6">
                        <button onClick={() => setModalAbierto(false)} className="btn-outline">
                          Cancelar
                        </button>

                        <button className="btn-primary flex-1 cursor-pointer disabled:opacity-50" type="submit" disabled={guardando}>
                          {guardando
                            ? 'Guardando...'
                            : id
                              ? 'Guardar colección'
                              : 'Agregar'}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </Modal>

            <Modal abierto={modalAbiertoEdicion} onCerrar={() => setModalAbiertoEdicion(false)} titulo="Registrar producto">
              <div className="text-sm text-slate-600">
                <form onSubmit={actualizarColeccion}>
                  <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-auto w-full max-w-xl bg-white shadow-xl">
                      <div className="flex items-center justify-between border-b border-sara-line p-6">
                        <div>
                          <h3 className="text-xl">
                            Nueva Colección
                          </h3>
                          <p className="mt-1 text-xs text-sara-stone">
                            Completa la información de la colección.
                          </p>
                        </div>

                        <button onClick={() => setModalAbiertoEdicion(false)} className="text-sara-stone hover:text-sara-ink">
                          <X size={21} />
                        </button>
                      </div>

                      <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6">
                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                            Nombre de la colección
                          </label>
                          <input className="input" onChange={(e) => setTitulo(e.target.value)} value={titulo} placeholder="Ej. Nuevos comienzos" />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-stone">
                            Descripción
                          </label>
                          <textarea className="input min-h-24 resize-y" onChange={(e) => setDescripcion(e.target.value)} value={descripcion} placeholder="Describe la colección..." />
                        </div>


                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-ink">
                            Imagen de la colección
                          </label>

                          <div className="h-[400px] overflow-y-auto rounded-xl border border-sara-line bg-white p-3">
                            {imagenes.length === 0 ? (
                              <div className="flex flex-col items-center justify-center py-12 text-center">
                                <p className="text-sm font-medium text-sara-ink">
                                  No hay imágenes registradas
                                </p>
                                <p className="mt-1 text-xs text-sara-stone">
                                  Registra imágenes en el apartado Extra.
                                </p>
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {imagenes.map((img) => (
                                  <button key={img.id} type="button" onClick={() => setImagenId(img.id)} className={`group overflow-hidden rounded-xl border transition-all ${imagenId === img.id
                                    ? "border-sara-ink ring-2 ring-sara-ink/10"
                                    : "border-sara-line hover:border-sara-stone"
                                    }`}>
                                    <div className="relative aspect-[4/3] bg-sara-cream">
                                      <img src={img?.url.startsWith("http")
                                        ? img?.url
                                        : `${import.meta.env.VITE_API_URL}${img?.url}`
                                      }
                                        alt={img.nombre} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />

                                      {imagenId === img.id && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                          <CheckCircle size={42} color="white" />
                                        </div>
                                      )}
                                    </div>

                                    <p className="truncate px-2 py-2 text-xs font-medium text-sara-ink">
                                      {img.nombre}
                                    </p>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {!imagenId && (
                            <p className="mt-2 text-xs text-sara-stone">
                              Selecciona una imagen para tu colección.
                            </p>
                          )}

                          {imagenId !== null && (
                            <button type="button" onClick={() => setImagenId(null)} className="mt-2 text-xs font-medium text-red-500 hover:underline">
                              Quitar imagen seleccionada
                            </button>
                          )}
                        </div>


                        <div>
                          {colecciones.length === 0 ?
                            (
                              <div className="flex">
                                <button type="button" onClick={() => setPrincipal("Si")}
                                  className={`btn-border flex items-center justify-center opacity-0 gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${principal
                                    ? "border-sara-ink bg-sara-ink text-white"
                                    : "border-sara-line bg-white text-sara-stone hover:border-sara-stone"
                                    }`}>
                                  <CheckCircle /> Sí
                                </button>
                              </div>
                            ) : (
                              <div>
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-sara-ink">
                                  ¿Es la colección principal?
                                </label>

                                <div className="grid grid-cols-2 gap-3">
                                  <button type="button" onClick={() => setPrincipal("Si")}
                                    className={`btn-border flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${principal
                                      ? "border-sara-ink bg-sara-ink text-white"
                                      : "border-sara-line bg-white text-sara-stone hover:border-sara-stone"
                                      }`}>
                                    <CheckCircle /> Sí
                                  </button>

                                  <button type="button" onClick={() => setPrincipal("Si")} className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${!principal
                                    ? "border-sara-ink bg-sara-ink text-white"
                                    : "border-sara-line bg-white text-sara-stone hover:border-sara-stone"
                                    }`}>
                                    <CircleX /> No
                                  </button>
                                </div>

                                <p className="mt-2 text-xs text-sara-stone">
                                  La colección principal será la que tenga mayor protagonismo en las páginas.
                                </p>
                              </div>
                            )}
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 border-t border-sara-line p-6">
                        <button onClick={() => setModalAbiertoEdicion(false)} className="btn-outline">
                          Cancelar
                        </button>

                        <button className="btn-primary flex-1 cursor-pointer disabled:opacity-50" type="submit" disabled={guardando}>
                          {guardando
                            ? 'Guardando...'
                            : id
                              ? 'Guardar cambios'
                              : 'Agregar'}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </Modal>
          </div>
        </>
      )}
    </>
  );
}