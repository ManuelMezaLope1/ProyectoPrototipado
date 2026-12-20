import { getToken } from "./AuthServicio";
import type { UsuarioInterfaz } from "./interfaz/UsuarioInterfaz";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerPerfil() {
  const token = getToken();

  if (!token) {
    throw new Error('No existe un token de autenticación.');
  }

  const response = await fetch(
    `${API_URL}/api/v1/private/micuenta`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('No se pudo obtener el perfil del usuario.');
  }

  return await response.json();
}

export async function actualizarUsuario(id: number, usuario: UsuarioInterfaz): Promise<UsuarioInterfaz> {
  const token = getToken();

  if (!token) {
    throw new Error('No existe un token de autenticación.');
  }

  const response = await fetch(`${API_URL}/api/v1/private/micuenta/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(usuario),
  });

  if (!response.ok) {
    throw new Error('No se pudo actualizar los datos del usuario.');
  }

  return response.json();
}

export async function cambiarPassword(passwordActual: string, passwordNuevo: string): Promise<String> {
  const token = getToken();

  if (!token) {
    throw new Error('No existe un token de autenticación.');
  }

  const response = await fetch(`${API_URL}/api/v1/private/cambiar-password`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({passwordActual, passwordNuevo}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "No se pudo cambiar la contraseña."
    );
  }

  return data.message;
}