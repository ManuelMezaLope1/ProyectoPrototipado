import { useEffect, useState, type FormEvent } from 'react';
import Field from '../../../../data/Field';
import TituloPanel from '../variables/TituloPanel';
import { Plus } from 'lucide-react';
import type { DireccionCompleta, DistritoInterfaz } from '../../../../servicios/direcciones/interfaz/DireccionInterfaz';
import { actualizarDireccionApi, eliminarDireccionApi, obtenerDirecciones, obtenerDistritos, registrarDireccion } from '../../../../servicios/direcciones/DireccionServicio';
import Modal from '../../../admin/dashboard/variables/Modal';
import Swal from 'sweetalert2';
import { obtenerPerfil } from '../../../../servicios/auth/UsuarioServicio';
import { Cargando } from '../../../../componentes/extra/Cargando';

export default function Direcciones() {
  const [editing, setEditing] = useState(null);
  const [distritos, setDistritos] = useState<DistritoInterfaz[]>([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modalAbiertoEdicion, setModalAbiertoEdicion] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [loading, setLoading] = useState(true);

  const [id, setId] = useState<any | null>(null);
  const [nombre, setNombre] = useState("");
  const [distritoId, setDistritoId] = useState<number | null>(null);
  const [direccion, setDireccion] = useState("");
  const [direcciones, setDirecciones] = useState<DireccionCompleta[]>([]);
  const [usuarioId, setUsuarioId] = useState<any | null>(null);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setLoading(true);
        const dataUsuario = await obtenerPerfil();
        setUsuarioId(dataUsuario?.id);

        const [dataDistritos, dataDirecciones] = await Promise.all([
          obtenerDistritos(),
          obtenerDirecciones(dataUsuario?.id)
        ]);

        setDistritos(dataDistritos);
        setDirecciones(dataDirecciones);

        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error("Error al cargar datos:", error);
        setDistritos([]);
        setDirecciones([]);
      } finally {
        setLoading(false);
      }
    }

    cargarDatos();
  }, []);

  const limpiarFormulario = () => {
    setNombre('');
    setDireccion('');
    setDistritoId(null);
  };

  const normalizarDireccion = (respuesta: any): DireccionCompleta => ({
    ...respuesta,
    distrito:
      typeof respuesta.distrito === "object"
        ? respuesta.distrito?.nombre ?? ""
        : respuesta.distrito
  });

  const guardarDireccion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre.trim() || !direccion.trim() || distritoId === null) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Complete todos los campos"
      });
      return;
    }

    const nombreExiste = direcciones.some(
      (col) =>
        col.nombre.trim().toLowerCase() === nombre.trim().toLowerCase() ||
        col.direccion.trim().toLowerCase() === direccion.trim().toLowerCase()
    );

    if (nombreExiste) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Ese nombre o dirección ya existe"
      });
      return;
    }

    try {
      setGuardando(true);

      const datos = {
        nombre: nombre.trim(),
        distritoId,
        direccion: direccion.trim(),
        usuarioId: usuarioId
      };

      const respuesta = await registrarDireccion(datos);

      const nuevaDireccion = normalizarDireccion(respuesta);

      setDirecciones(prev => [...prev, nuevaDireccion]);

      Swal.fire({
        title: "Felicidades",
        icon: "success",
        text: "Se registró una nueva dirección.",
        timer: 1000,
        showConfirmButton: false
      });

      limpiarFormulario();
      setModalAbierto(false);

    } catch (error) {
      console.error("Error al registrar dirección:", error);

      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al registrar la dirección."
      });

    } finally {
      setGuardando(false);
    }
  };

  const editarDireccion = (direccion: DireccionCompleta) => {
    setId(direccion.id);
    setNombre(direccion.nombre);
    setDireccion(direccion.direccion);
    setDistritoId(Number(direccion.distritoId));

    setModalAbiertoEdicion(true);
  }

  const actualizarDireccion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre.trim() || !direccion.trim() || distritoId === null) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Complete todos los campos"
      });
      return;
    }

    const nombreExiste = direcciones.some(
      (col) =>
        col.id !== id &&
        (
          col.nombre.trim().toLowerCase() === nombre.trim().toLowerCase() ||
          col.direccion.trim().toLowerCase() === direccion.trim().toLowerCase()
        )
    );

    if (nombreExiste) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Ese nombre o dirección ya existe"
      });
      return;
    }

    try {
      setGuardando(true);

      const datos = {
        nombre: nombre.trim(),
        distritoId,
        direccion: direccion.trim()
      };

      const respuesta = await actualizarDireccionApi(id, datos);

      const direccionActualizada = normalizarDireccion(respuesta);

      setDirecciones(prev =>
        prev.map(dir =>
          dir.id === id ? direccionActualizada : dir
        )
      );

      Swal.fire({
        title: "Felicidades",
        icon: "success",
        text: "Se actualizó la dirección.",
        timer: 1000,
        showConfirmButton: false
      });

      limpiarFormulario();
      setModalAbiertoEdicion(false);

    } catch (error) {
      console.error("Error al actualizar dirección:", error);

      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al actualizar la dirección."
      });

    } finally {
      setGuardando(false);
    }
  };

  const eliminarDireccion = (id: number) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Deseas eliminar esta dirección?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarDireccionApi(id);

          setDirecciones(prev =>
            prev.filter(dir => dir.id !== id)
          );

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se eliminó la dirección.",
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
              : 'No se pudo eliminar la dirección.',
          });
        }
      }
    });
  }

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando direcciones..." />
        </div>
      ) : (
        <>
          <div>
            <TituloPanel eyebrow="Entrega" title="Direcciones">
              <button type="button" onClick={() => setModalAbierto(true)} className="btn-outline">
                <Plus size={16} strokeWidth={1.8} />
                Agregar dirección
              </button>
            </TituloPanel>

            <div className="mt-8 space-y-5">
              {direcciones.length === 0 ? (
                <div className="border border-dashed border-sara-line px-6 py-16 text-center text-[13px] text-sara-stone">
                  Aún no guardaste ninguna dirección. Las usarás para el envío a domicilio.
                </div>
              ) : (
                <>
                  {direcciones.map((a) => (
                    <div key={a?.id} className="flex flex-wrap items-start justify-between gap-5 border border-sara-line px-6 py-5">
                      <div className="text-[13px] leading-6">
                        <p className="flex items-center gap-3">
                          <span className="text-2xl">{a?.nombre}</span>
                        </p>
                        <p className="mt-1 text-sara-stone">
                          {a?.direccion}, {a?.distrito}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-5 text-[12px] font-semibold">
                        <button type="button" onClick={() => editarDireccion(a)} className="border-b border-sara-ink pb-0.5">
                          Editar
                        </button>
                        <button type="button" onClick={() => eliminarDireccion(a.id)} className="border-b border-red-700 pb-0.5 text-red-700">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          <Modal maxWidth="max-w-xl" abierto={modalAbierto} onCerrar={() => { setModalAbierto(false); limpiarFormulario() }} titulo="Registrar producto">
            <form onSubmit={guardarDireccion} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nombre (Casa, Trabajo…)" htmlFor="ad-label">
                  <input id="ad-label" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </Field>

                <Field label="Distrito" htmlFor="ad-district">
                  <select id="ad-district" value={distritoId ?? ""} onChange={(e) => setDistritoId(e.target.value === "" ? null : Number(e.target.value))}
                    required>
                    <option value="">Seleccione el distrito</option>
                    {distritos.map((d) => (
                      <option key={d?.id} value={d?.id}>
                        {d?.nombre}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Dirección" htmlFor="ad-street" className="sm:col-span-2">
                  <input id="ad-street" value={direccion} onChange={(e) => setDireccion(e.target.value)} placeholder="Av. / Calle y número, dpto." />
                </Field>
              </div>

              <div className="flex justify-end gap-3 border-t border-sara-line pt-5">
                <button type="button" onClick={() => { setModalAbierto(false); limpiarFormulario() }} className="btn-outline">
                  Cancelar
                </button>

                <button type="submit" className="btn-primary">
                  Guardar Direccion
                </button>
              </div>
            </form>
          </Modal>

          <Modal maxWidth="max-w-xl" abierto={modalAbiertoEdicion} onCerrar={() => { setModalAbiertoEdicion(false); limpiarFormulario() }} titulo="Registrar producto">
            <form onSubmit={actualizarDireccion} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nombre (Casa, Trabajo…)" htmlFor="ad-label">
                  <input id="ad-label" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </Field>

                <Field label="Distrito" htmlFor="ad-district">
                  <select id="ad-district" value={distritoId ?? ""} onChange={(e) => setDistritoId(e.target.value === "" ? null : Number(e.target.value))}
                    required>
                    <option value="">Seleccione el distrito</option>
                    {distritos.map((d) => (
                      <option key={d?.id} value={d?.id}>
                        {d?.nombre}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Dirección" htmlFor="ad-street" className="sm:col-span-2">
                  <input id="ad-street" value={direccion} onChange={(e) => setDireccion(e.target.value)} placeholder="Av. / Calle y número, dpto." />
                </Field>
              </div>

              <div className="flex justify-end gap-3 border-t border-sara-line pt-5">
                <button type="button" onClick={() => { setModalAbiertoEdicion(false); limpiarFormulario() }} className="btn-outline">
                  Cancelar
                </button>

                <button type="submit" className="btn-primary">
                  Actualizar Direccion
                </button>
              </div>
            </form>
          </Modal>
        </>
      )}
    </>
  );
}