
import { useEffect, useState } from "react";
import type { ColorInterfaz } from "../../../../../servicios/colores/interfaz/ColorInterfaz";
import { actualizarColor, eliminarColorApi, obtenerColores, registrarColor } from "../../../../../servicios/colores/ColorServicio";
import Swal from "sweetalert2";
import { Cargando } from "../../../../../componentes/extra/Cargando";

export default function ColoresExtra() {
  const [colores, setColores] = useState<ColorInterfaz[]>([]);
  const [nombre, setNombre] = useState("");
  const [hex, setHex] = useState("");
  const [id, setId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setLoading(true);

        const data = await obtenerColores();
        setColores(data)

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
    setNombre('');
    setHex('');
    setId(null);
  };

  const guardarColor = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre.trim() || !/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Ingresa un nombre y un código HEX válido."
      });
      return;
    }

    const datosExiste = colores.some(
      (col) =>
        col.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
    ) || colores.some(
      (col) =>
        col.hex.trim().toLowerCase() === hex.trim().toLowerCase()
    );

    setGuardando(true);

    try {
      if (id !== null) {
        const colorActualizado = await actualizarColor(id, {
          nombre: nombre.trim(),
          hex: hex.trim(),
        });

        setColores(prev =>
          prev.map(cat =>
            cat.id === id ? colorActualizado : cat
          )
        );

        Swal.fire({
          title: "Felicidades",
          icon: "success",
          text: "Se actualizó el color.",
          timer: 1000
        });
      } else {
        if (datosExiste) {
          Swal.fire({
            title: "Color duplicado",
            text: "Ya existe un color con ese nombre o código hex.",
            icon: "warning",
          });
          return;
        } else {
          const nuevoColor = await registrarColor({
            nombre: nombre.trim(),
            hex: hex.trim(),
          });

          setColores(prev => [...prev, nuevoColor]);

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se registró un nuevo color.",
            timer: 1000
          });
        }
      }

      limpiarFormulario();
    } catch (error) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al registrar el color:" + error,
        timer: 1000
      });

      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo registrar el color.'
      );
    } finally {
      setGuardando(false);
    }
  };

  const editarColor = (color: ColorInterfaz) => {
    setNombre(color.nombre);
    setHex(color.hex);
    setId(color.id);
  };

  const eliminarColor = (id: number) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Deseas eliminar este color?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarColorApi(id);

          setColores(prev =>
            prev.filter(cat => cat.id !== id)
          );

          if (id === id) {
            limpiarFormulario();
          }

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se eliminó el color.",
            timer: 1000
          });
        } catch (error) {
          console.error(error);
          Swal.fire({
            title: 'Error',
            icon: 'error',
            text: error instanceof Error
              ? error.message
              : 'No se pudo eliminar el color.',
          });
        }
      }
    });
  };

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando colores..." />
        </div>
      ) : (
        <>
          <div className="space-y-6">

            <div>
              <h2 className="text-2xl">Colores disponibles</h2>
              <p className="mt-1 text-sm text-sara-stone">
                Administra los colores que se utilizarán en el catálogo.
              </p>
            </div>

            <form onSubmit={guardarColor} className="grid gap-4 border border-sara-line bg-white p-6 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase">
                  Nombre del color
                </label>
                <input className="input" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Azul" required />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase">
                  Código HEX
                </label>
                <div className="flex gap-2">
                  <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} className="h-10 w-12 cursor-pointer border border-sara-line" />
                  <input className="input" value={hex} onChange={(e) => setHex(e.target.value)} placeholder="#000000" required />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <button type="submit" className="btn-primary flex-1">
                  {guardando
                    ? 'Guardando...'
                    : id
                      ? 'Guardar cambios'
                      : 'Agregar'}
                </button>

                {id && (
                  <button type="button" onClick={limpiarFormulario} className="btn-outline">
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {loading ? (
                <div className="flex flex-col items-center justify-center gap-3 py-14">
                  <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-sara-line border-t-sara-ink" />
                  <p className="text-sm font-medium text-sara-stone">
                    Cargando colores...
                  </p>
                  <span className="text-xs text-sara-stone/70">
                    Estamos preparando la información
                  </span>
                </div>
              ) : colores.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sara-cream">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-sara-stone" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6M9 16h3" />
                    </svg>
                  </div>

                  <h3 className="text-sm font-semibold text-sara-ink">
                    No hay colores registrados
                  </h3>

                  <p className="mt-1 max-w-xs text-sm leading-relaxed text-sara-stone">
                    Todavía no tienes colores disponibles. Los colores que registres
                    aparecerán aquí.
                  </p>
                </div>
              ) : (
                colores.map((color) => (
                  <div key={color.id} className="flex items-center gap-4 border border-sara-line bg-white p-4">
                    <div className="h-14 w-14 shrink-0 border border-sara-line" style={{ backgroundColor: color.hex }} />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{color.nombre}</p>
                      <p className="text-xs text-sara-stone">{color.hex}</p>

                      <div className="mt-2 flex gap-3 text-xs">
                        <button onClick={() => editarColor(color)} className="text-sara-brown hover:underline">
                          Editar
                        </button>
                        º
                        <button onClick={() => eliminarColor(color.id)} className="text-red-600 hover:underline">
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))

              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}