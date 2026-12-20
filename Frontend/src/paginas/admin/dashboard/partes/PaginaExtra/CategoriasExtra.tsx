import { useEffect, useState, type FormEvent } from 'react';
import type { CategoriaInterfaz } from '../../../../../servicios/categorias/interfaz/CategoriaInterfaz';
import { actualizarCategoria, obtenerCategorias, registrarCategoria, eliminarCategoriaApi } from '../../../../../servicios/categorias/CategoriaServicio';
import Swal from 'sweetalert2';
import { Cargando } from '../../../../../componentes/extra/Cargando';

export default function CategoriasExtra() {
  const [categorias, setCategorias] = useState<CategoriaInterfaz[]>([]);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [id, setId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    async function cargarDatos() {
      try {
        setLoading(true);

        const data = await obtenerCategorias();
        setCategorias(data);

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
    setDescripcion('');
    setId(null);
  };

  const guardarCategoria = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre.trim() || !descripcion.trim()) return;

    const nombreExiste = categorias.some(
      (col) =>
        col.nombre.trim().toLowerCase() === nombre.trim().toLowerCase()
    );

    try {
      if (id !== null) {
        const categoriaActualizada = await actualizarCategoria(id, {
          nombre: nombre.trim(),
          descripcion: descripcion.trim(),
        });

        setCategorias(prev =>
          prev.map(cat =>
            cat.id === id ? categoriaActualizada : cat
          )
        );

        Swal.fire({
          title: "Felicidades",
          icon: "success",
          text: "Se actualizó la categoría.",
          timer: 1000
        });
      } else {
        if (nombreExiste) {
          Swal.fire({
            title: "Colección duplicada",
            text: "Ya existe una categoría con ese nombre.",
            icon: "warning",
          });
          return;
        } else {
          const nuevaCategoria = await registrarCategoria({
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
          });

          setCategorias(prev => [...prev, nuevaCategoria]);

          Swal.fire({
            title: "Felicidades",
            icon: "success",
            text: "Se registró una nueva categoria.",
            timer: 1000
          });
        }
      }

      limpiarFormulario();
    } catch (error) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al registrar la categoria:" + error,
        timer: 1000
      });

      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo registrar la categoría.'
      );
    } finally {
      setGuardando(false);
    }
  };

  const editarCategoria = (cat: CategoriaInterfaz) => {
    setNombre(cat.nombre);
    setDescripcion(cat.descripcion);
    setId(cat.id);
  };

  const eliminarCategoria = (id: number) => {
    Swal.fire({
      title: "¿Está seguro?",
      icon: "warning",
      text: "¿Deseas eliminar esta categoría?",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Estoy seguro"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarCategoriaApi(id);

          setCategorias(prev =>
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
          <Cargando mensaje="Cargando categorias..." />
        </div>
      ) : (
        <>
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl">Categorías</h2>
              <p className="mt-1 text-sm text-sara-stone">
                Organiza las prendas de tu catálogo.
              </p>
            </div>

            <form onSubmit={guardarCategoria} className="grid gap-4 border border-sara-line bg-white p-6 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase">
                  Nombre
                </label>

                <input className="input" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Mujer" required
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase">
                  Descripción
                </label>

                <input className="input" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Ej. Ropa de mujer" required />
              </div>

              <div className="flex items-end gap-2">
                <button className="btn-primary flex-1 cursor-pointer disabled:opacity-50" type="submit" disabled={guardando}>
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

            {/* Tabla */}
            <div className="overflow-x-auto border border-sara-line bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-sara-sand text-xs uppercase text-center">
                  <tr>
                    <th className="p-4">Nombre</th>
                    <th className="p-4">Descripción</th>
                    <th className="p-4 text-center">Acciones</th>
                  </tr>
                </thead>

                <tbody className="text-center">
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-sara-stone">
                        Cargando categorías...
                      </td>
                    </tr>
                  ) : categorias.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-sara-stone">
                        No hay categorías registradas.
                      </td>
                    </tr>
                  ) : (
                    categorias.map((cat) => (
                      <tr key={cat.id} className="border-t border-sara-line">
                        <td className="p-4 font-medium">{cat.nombre}</td>

                        <td className="p-4">{cat.descripcion}</td>

                        <td className="p-4">
                          <div className="flex justify-center gap-3">
                            <button type="button" onClick={() => editarCategoria(cat)} className="text-sara-brown hover:underline">
                              Editar
                            </button>

                            <button type="button" onClick={() => eliminarCategoria(cat.id)} className="text-red-600 hover:underline">
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </>
  );
}