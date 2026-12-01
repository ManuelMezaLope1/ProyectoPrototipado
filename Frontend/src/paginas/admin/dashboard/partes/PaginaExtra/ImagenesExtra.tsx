
import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2, Upload, Pencil, X, Save, Loader2, } from 'lucide-react';
import Swal from 'sweetalert2';
import type { ImagenInterfaz } from '../../../../../servicios/imagenes/interfaz/ImagenInterfaz';
import { obtenerImagenes, registrarImagen, actualizarImagen, eliminarImagenApi } from '../../../../../servicios/imagenes/ImagenServicio';
import type { ArchivoSeleccionado } from '../../../../../servicios/imagenes/interfaz/ArchivoSeleccionado';

const API_URL = import.meta.env.VITE_API_URL;

export default function ImagenesExtra() {
  const [imagenes, setImagenes] = useState<ImagenInterfaz[]>([]);
  const [archivos, setArchivos] = useState<ArchivoSeleccionado[]>([]);

  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [url, setUrl] = useState('');

  const [editId, setEditId] = useState<number | null>(null);
  const [archivoEdicion, setArchivoEdicion] = useState<File | undefined>();

  const [loading, setLoading] = useState(true);
  const [guardando, setGuardando] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // ==========================================
  // CARGAR IMÁGENES DESDE SPRING BOOT
  // ==========================================

  const cargarImagenes = async () => {
    try {
      setLoading(true);

      const data = await obtenerImagenes();
      setImagenes(data);
    } catch (error) {
      console.error('Error al cargar imágenes:', error);

      Swal.fire({
        title: 'Error',
        text: 'No se pudieron cargar las imágenes.',
        icon: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarImagenes();
  }, []);

  // ==========================================
  // SELECCIONAR IMÁGENES
  // ==========================================

  const seleccionarImagenes = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seleccionados = Array.from(e.target.files || []);

    const validos = seleccionados.filter(archivo =>
      ['image/jpeg', 'image/png', 'image/webp'].includes(archivo.type)
    );

    const nuevos = validos.map(archivo => ({
      archivo,
      url: URL.createObjectURL(archivo),
    }));

    setArchivos(prev => [...prev, ...nuevos]);

    if (validos.length !== seleccionados.length) {
      Swal.fire({
        title: 'Formato no permitido',
        text: 'Solo se permiten imágenes JPG, PNG y WEBP.',
        icon: 'warning',
      });
    }

    e.target.value = '';
  };

  // ==========================================
  // LIMPIAR ARCHIVOS SELECCIONADOS
  // ==========================================

  const limpiarArchivos = () => {
    archivos.forEach(item => URL.revokeObjectURL(item.url));
    setArchivos([]);
  };

  const quitarArchivo = (index: number) => {
    const archivo = archivos[index];

    if (archivo) {
      URL.revokeObjectURL(archivo.url);
    }

    setArchivos(prev => prev.filter((_, i) => i !== index));
  };

  // ==========================================
  // REGISTRAR IMÁGENES
  // ==========================================

  const subirImagenes = async () => {
    if (archivos.length === 0) {
      Swal.fire({
        title: 'Atención',
        text: 'Selecciona al menos una imagen.',
        icon: 'warning',
      });
      return;
    }

    const imagenExiste = imagenes.some(
      (img) =>
        img.nombre.trim().toLowerCase() === nombre.trim().toLowerCase() ||
        img.url.trim().toLowerCase() === url.trim().toLowerCase()
    );

    try {
      if (imagenExiste) {
        Swal.fire({
          title: "Colección duplicada",
          text: "Ya existe un título con ese nombre.",
          icon: "warning",
        });
        return;
      } else {
        setGuardando(true);

        const resultados = await Promise.all(
          archivos.map(item =>
            registrarImagen(
              item.archivo.name,
              item.archivo.type,
              item.archivo
            )
          )
        );

        setImagenes(prev => [...resultados, ...prev]);

        limpiarArchivos();

        Swal.fire({
          title: 'Felicidades',
          text: 'Las imágenes se registraron correctamente.',
          icon: 'success',
          timer: 1200,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error('Error al subir imágenes:', error);

      Swal.fire({
        title: 'Error',
        text: error instanceof Error
          ? error.message
          : 'No se pudieron subir las imágenes.',
        icon: 'error',
      });

    } finally {
      setGuardando(false);
    }
  };

  // ==========================================
  // EDITAR IMAGEN
  // ==========================================

  const editarImagen = (imagen: ImagenInterfaz) => {
    setEditId(imagen.id);
    setNombre(imagen.nombre);
    setTipo(imagen.tipo);
    setArchivoEdicion(undefined);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const guardarEdicion = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editId === null || !nombre.trim()) {
      return;
    }

    try {
      setGuardando(true);

      const actualizada = await actualizarImagen(
        editId,
        nombre.trim(),
        archivoEdicion?.type || tipo,
        archivoEdicion
      );

      setImagenes(prev =>
        prev.map(img =>
          img.id === editId ? actualizada : img
        )
      );

      cancelarEdicion();

      Swal.fire({
        title: 'Felicidades',
        text: 'La imagen se actualizó correctamente.',
        icon: 'success',
        timer: 1200,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error('Error al actualizar:', error);

      Swal.fire({
        title: 'Error',
        text: error instanceof Error
          ? error.message
          : 'No se pudo actualizar la imagen.',
        icon: 'error',
      });

    } finally {
      setGuardando(false);
    }
  };

  const cancelarEdicion = () => {
    setEditId(null);
    setNombre('');
    setTipo('');
    setArchivoEdicion(undefined);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  // ==========================================
  // ELIMINAR IMAGEN
  // ==========================================

  const eliminarImagen = async (id: number) => {
    const resultado = await Swal.fire({
      title: '¿Está seguro?',
      text: 'Esta imagen será eliminada permanentemente.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Estoy seguro',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#8a6a4f',
      cancelButtonColor: '#999',
    });

    if (!resultado.isConfirmed) return;

    try {
      await eliminarImagenApi(id);

      setImagenes(prev =>
        prev.filter(img => img.id !== id)
      );

      if (editId === id) {
        cancelarEdicion();
      }

      Swal.fire({
        title: 'Felicidades',
        text: 'Se eliminó la imagen correctamente.',
        icon: 'success',
        timer: 1200,
        showConfirmButton: false,
      });

    } catch (error) {
      console.error('Error al eliminar:', error);

      Swal.fire({
        title: 'Error',
        text: error instanceof Error
          ? error.message
          : 'No se pudo eliminar la imagen.',
        icon: 'error',
      });
    }
  };

  // ==========================================
  // URL DE IMAGEN
  // ==========================================

  const obtenerUrlImagen = (url: string) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }

    return `${API_URL}${url}`;
  };

  // ==========================================
  // VISTA
  // ==========================================

  return (
    <section className="space-y-6">

      {/* ENCABEZADO */}

      <div>
        <h2 className="text-2xl font-display text-sara-ink">
          Imágenes
        </h2>

        <p className="text-sm text-sara-stone mt-1">
          Gestiona las imágenes utilizadas en tu tienda.
        </p>
      </div>

      {/* FORMULARIO DE EDICIÓN */}

      {editId !== null && (
        <form
          onSubmit={guardarEdicion}
          className="border border-sara-line rounded-2xl p-5 bg-white space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sara-ink">
              Editar imagen
            </h3>

            <button
              type="button"
              onClick={cancelarEdicion}
              className="text-sara-stone hover:text-sara-ink"
            >
              <X size={19} />
            </button>
          </div>

          <div>
            <label className="text-sm text-sara-stone">
              Nombre de la imagen
            </label>

            <input
              type="text"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              className="input w-full mt-1"
              required
            />
          </div>

          <div>
            <label className="text-sm text-sara-stone">
              Reemplazar archivo (opcional)
            </label>

            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={e => {
                const file = e.target.files?.[0];

                if (file) {
                  setArchivoEdicion(file);
                  setTipo(file.type);
                }
              }}
              className="block w-full text-sm mt-2"
            />

            {archivoEdicion && (
              <p className="text-xs text-sara-stone mt-2">
                Nuevo archivo: {archivoEdicion.name}
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={guardando}
              className="btn-primary inline-flex items-center gap-2"
            >
              {guardando
                ? <Loader2 size={16} className="animate-spin" />
                : <Save size={16} />
              }

              Guardar cambios
            </button>

            <button
              type="button"
              onClick={cancelarEdicion}
              className="btn-outline"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* SUBIR IMÁGENES */}

      <div className="border border-dashed border-sara-line rounded-2xl p-8 text-center bg-sara-cream/30">

        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4">
          <ImagePlus size={25} className="text-sara-brown" />
        </div>

        <h3 className="font-medium text-sara-ink">
          Sube tus imágenes
        </h3>

        <p className="text-sm text-sara-stone mt-2">
          Selecciona imágenes desde tu dispositivo.
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="btn-primary mt-5 inline-flex items-center gap-2"
        >
          <Upload size={17} />
          Seleccionar imágenes
        </button>

        <input
          ref={editId === null ? inputRef : null}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={seleccionarImagenes}
        />

        <p className="text-xs text-sara-stone mt-3">
          Formatos permitidos: JPG, PNG y WEBP.
        </p>
      </div>

      {/* PREVISUALIZACIÓN DE ARCHIVOS */}

      {archivos.length > 0 && (
        <div className="border border-sara-line rounded-xl p-4 space-y-4">

          <div className="flex justify-between items-center">
            <h3 className="font-medium text-sara-ink">
              Imágenes seleccionadas ({archivos.length})
            </h3>

            <button
              type="button"
              onClick={limpiarArchivos}
              className="text-xs text-red-600"
            >
              Limpiar todo
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {archivos.map((item, index) => (
              <div key={`${item.archivo.name}-${index}`} className="relative">

                <img
                  src={item.url}
                  alt={item.archivo.name}
                  className="aspect-square w-full object-cover rounded-xl"
                />

                <button
                  type="button"
                  onClick={() => quitarArchivo(index)}
                  className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow"
                >
                  <X size={15} />
                </button>

                <p className="text-xs text-sara-stone truncate mt-2">
                  {item.archivo.name}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={subirImagenes}
            disabled={guardando}
            className="btn-primary inline-flex items-center gap-2"
          >
            {guardando
              ? <Loader2 size={16} className="animate-spin" />
              : <Upload size={16} />
            }

            Subir imágenes
          </button>
        </div>
      )}

      {/* GALERÍA */}

      <div>

        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-sara-ink">
            Galería de imágenes
          </h3>

          <span className="text-xs text-sara-stone">
            {imagenes.length} imágenes
          </span>
        </div>

        {loading ? (
          <div className="text-center p-10 text-sara-stone">
            <Loader2 className="animate-spin mx-auto mb-2" />
            Cargando imágenes...
          </div>
        ) : imagenes.length === 0 ? (

          <div className="border border-sara-line rounded-xl p-10 text-center">
            <ImagePlus
              size={30}
              className="mx-auto text-sara-stone mb-3"
            />

            <p className="text-sm text-sara-stone">
              Todavía no tienes imágenes registradas.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {imagenes.map(imagen => (
              <div key={imagen.id} className="group border border-sara-line rounded-xl overflow-hidden bg-white">

                <div className="aspect-square bg-sara-cream">
                  <img src={obtenerUrlImagen(imagen.url)} alt={imagen.nombre} className="w-full h-full object-cover" />
                </div>

                <div className="p-3">
                  <p className="text-sm text-sara-ink truncate">
                    {imagen.nombre}
                  </p>

                  <p className="text-xs text-sara-stone mt-1">
                    {imagen.tipo}
                  </p>

                  <p className="text-xs text-sara-stone mt-1">
                    {new Date(imagen.fechaRegistro).toLocaleDateString()}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <button type="button" onClick={() => editarImagen(imagen)} className="text-xs text-sara-brown flex items-center gap-1 hover:underline">
                      <Pencil size={14} /> Editar
                    </button>

                    <button type="button" onClick={() => eliminarImagen(imagen.id)} className="text-xs text-red-600 flex items-center gap-1 hover:underline">
                      <Trash2 size={14} /> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}