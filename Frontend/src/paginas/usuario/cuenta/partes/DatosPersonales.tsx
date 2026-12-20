import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../contexto/AuthContexto';
import Field, { PasswordInput } from '../../../../data/Field';
import TituloPanel from '../variables/TituloPanel';
import { actualizarUsuario, cambiarPassword, obtenerPerfil } from '../../../../servicios/auth/UsuarioServicio';
import Swal from 'sweetalert2';
import { Cargando } from '../../../../componentes/extra/Cargando';

function PersonalForm() {
  const [usuario, setUsuario] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [username, setUsername] = useState('');
  const [celular, setCelular] = useState<any>();

  useEffect(() => {
    async function cargarDatos() {
      try {
        const data= await obtenerPerfil();
        setLoading(true);
        setUsuario(data);
        setNombre(data.nombre)
        setApellido(data.apellido)
        setUsername(data.username)
        setCelular(data.celular)

        await new Promise(resolve => setTimeout(resolve, 150));
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.error("Error al cargar el perfil: ", error);
      } finally {
        setLoading(false);
      }
    }

    cargarDatos();
  }, []);

  const validarCelular = (celular: number) => {
    return /^9\d{8}$/.test(String(celular ?? "").trim());
  };

  const actualizarDatos = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre.trim() || !apellido.trim() || !username.trim() || !celular?.toString().trim()) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Complete todos los datos."
      });
      return;
    } else if (!validarCelular(celular)) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Formato de teléfono incorrecto. Ejm: 987654321"
      });
      return;
    }

    try {
      const usuarioActualizado = await actualizarUsuario(usuario?.id, {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        username: username.trim(),
        celular: celular
      });

      setUsuario(usuarioActualizado);

      Swal.fire({
        title: "Felicidades",
        icon: "success",
        text: "Se actualizaron sus datos.",
        timer: 1000,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: "Error al actualizar los datos del usuario:" + error,
        timer: 1000,
      });

      alert(
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar los datos del usuario.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center mt-5">
          <Cargando mensaje="Cargando datos..." />
        </div>
      ) : (
        <form onSubmit={actualizarDatos} className="grid gap-5 sm:grid-cols-2">
          <Field label="Nombre" htmlFor="p-name">
            <input id="p-name" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </Field>
          <Field label="Apellidos" htmlFor="p-last">
            <input id="p-last" value={apellido} onChange={(e) => setApellido(e.target.value)} />
          </Field>
          <Field label="Correo electrónico" htmlFor="p-email">
            <input id="p-email" type="email" value={username} onChange={(e) => setUsername(e.target.value)} disabled />
          </Field>
          <Field label="Celular" htmlFor="p-phone">
            <input id="p-phone" min="1" maxLength={9} type="number" value={celular} onChange={(e) => setCelular(e.target.value)} />
          </Field>
          <div className="flex items-center gap-5 sm:col-span-2">
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Guardando…' : 'Guarsdar cambios'}
            </button>
          </div>
        </form>
      )}
    </>
  );
}

function PasswordForm() {
  const [usuario, setUsuario] = useState<any>(null);
  const [passwordActual, setPasswordActual] = useState<any>();
  const [passwordNuevo, setPasswordNuevo] = useState<any>();
  const [passwordConfirmado, setPasswordConfirmado] = useState<any>();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    obtenerPerfil()
      .then((data) => {
        setUsuario(data);
      })
      .catch((error) => {
        console.error(error);
      })
  }, []);

  const validarContraseña = (contraseña: string) => {
    let contra: any;
    if (!contraseña || !contraseña.trim()) {
      contra = "";
    } else {
      contra = contraseña;
    }
    return contra;
  };

  const cambiarContraseña = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validarContraseña(passwordActual).trim() || !validarContraseña(passwordNuevo).trim() || !validarContraseña(passwordConfirmado).trim()) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "Complete todos los campos.",
      });
      return;
    } else if (passwordNuevo !== passwordConfirmado) {
      Swal.fire({
        title: "Oops...",
        icon: "warning",
        text: "La contraseña nueva y la confirmada deben ser iguales.",
      });
      return;
    }

    try {
      setSaving(true);
      const response = await cambiarPassword(passwordActual, passwordNuevo);

      setPasswordActual("");
      setPasswordNuevo("");
      setPasswordConfirmado("");

      Swal.fire({
        title: "Felicidades",
        icon: "success",
        text: "" + response,
        timer: 1000,
        showConfirmButton: false
      });
    } catch (error: any) {
      Swal.fire({
        title: "Oops...",
        icon: "error",
        text: error instanceof Error
          ? error.message
          : "No se pudo cambiar la contraseña.",
        showConfirmButton: true
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={cambiarContraseña} noValidate className="grid max-w-[460px] gap-5">
      <Field label="Contraseña actual" htmlFor="pw-current">
        <PasswordInput id="pw-current" value={passwordActual} onChange={(e) => setPasswordActual(e.target.value)} autoComplete="current-password" />
      </Field>
      <Field label="Nueva contraseña" htmlFor="pw-next">
        <PasswordInput id="pw-next" value={passwordNuevo} onChange={(e) => setPasswordNuevo(e.target.value)} autoComplete="new-password" showStrength />
      </Field>
      <Field label="Confirmar nueva contraseña" htmlFor="pw-confirm">
        <PasswordInput id="pw-confirm" value={passwordConfirmado} onChange={(e) => setPasswordConfirmado(e.target.value)} autoComplete="new-password" />
      </Field>
      <div className="flex items-center gap-5">
        <button type="submit" disabled={saving} className="btn-outline">
          {saving ? 'Guardando…' : 'Cambiar contraseña'}
        </button>
      </div>
    </form>
  );
}

function DeleteAccount() {
  const { deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  const handleDelete = async () => {
    await deleteAccount();
    navigate('/', { replace: true });
  };

  return (
    <div>
      <p className="max-w-xl text-[13px] leading-6 text-sara-stone">
        Se eliminarán tus datos, direcciones y preferencias. Tus pedidos anteriores se conservarán en la tienda.
      </p>
      {confirming ? (
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="text-[13px] font-semibold">¿Seguro? No se puede deshacer.</span>
          <button type="button" onClick={handleDelete} className="bg-red-700 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-red-800">
            Sí, eliminar mi cuenta
          </button>
          <button type="button" onClick={() => setConfirming(false)} className="border-b border-sara-ink pb-0.5 text-[12px] font-semibold">
            Cancelar
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirming(true)} className="mt-5 border-b border-red-700 pb-0.5 text-[12px] font-semibold text-red-700">
          Eliminar mi cuenta
        </button>
      )}
    </div>
  );
}

export default function Profile() {
  return (
    <div>
      <TituloPanel eyebrow="Tu perfil" title="Datos personales" />
      <div className="mt-10">
        <PersonalForm />
      </div>

      <section className="mt-14 border-t border-sara-line pt-10" aria-label="Seguridad">
        <h3 className="text-3xl">Contraseña</h3>
        <div className="mt-6">
          <PasswordForm />
        </div>
      </section>

      <section className="mt-14 border-t border-sara-line pt-10" aria-label="Eliminar cuenta">
        <h3 className="text-3xl">Eliminar cuenta</h3>
        <div className="mt-5">
          <DeleteAccount />
        </div>
      </section>
    </div>
  );
}