import { getToken } from "./AuthServicio";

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