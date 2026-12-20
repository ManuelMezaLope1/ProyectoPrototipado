
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../../../contexto/AuthContexto';
import { isEmail } from '../../../data/Validadores';
import AuthShell from './variables/AuthShell';
import Field, { PasswordInput } from '../../../data/Field';
import type { LoginInterfaz } from '../../../servicios/auth/interfaz/LoginInterfaz';

export default function Login() {
  const { login, isAuthenticated } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from ?? '/cuenta';

  const [form, setForm] = useState<LoginInterfaz>({
    username: '',
    password: '',
  });

  const [errors, setErrors] = useState<LoginInterfaz>({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const set =
    (field: keyof LoginInterfaz) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        setForm((current) => ({
          ...current,
          [field]: e.target.value,
        }));

        setErrors((current) => ({
          ...current,
          [field]: '',
        }));

        setFormError('');
      };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: LoginInterfaz = {};

    if (!isEmail(form.username)) {
      nextErrors.username = 'Ingresa un correo válido.';
    }

    if (!form.password?.trim()) {
      nextErrors.password = 'Ingresa tu contraseña.';
    }

    setErrors(nextErrors);
    setFormError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const res = await login({
        username: form.username,
        password: form.password,
      });

      await new Promise(resolve => setTimeout(resolve, 150));
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (res.ok) {
        navigate(from, { replace: true });
      } else {
        setFormError(
          res.error || 'Correo o contraseña incorrectos.'
        );
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      setFormError('No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthShell eyebrow="Bienvenida de nuevo" title="Inicia sesión" subtitle="Ingresa tus datos para continuar.">
        <form onSubmit={handleSubmit} className="space-y-5">
          {formError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {formError}
            </div>
          )}

          <Field label="Correo electrónico" error={errors.username}>
            <input id="username" name="username" type="email" placeholder="correo@ejemplo.com" value={form.username} onChange={set('username')} autoComplete="email" />
          </Field>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-sara-ink">
                Contraseña
              </label>

              <Link to="/recuperar-password" className="text-xs text-sara-stone transition hover:text-sara-ink">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <PasswordInput id="password" name="password" value={form.password} onChange={set('password')} placeholder="Ingresa tu contraseña" autoComplete="current-password" />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </button>

          <p className="text-center text-sm text-sara-stone">
            ¿Todavía no tienes una cuenta?{' '}
            <Link
              to="/registro"
              className="font-medium text-sara-ink underline underline-offset-4"
            >
              Regístrate
            </Link>
          </p>
        </form>
      </AuthShell>
    </>
  );
}