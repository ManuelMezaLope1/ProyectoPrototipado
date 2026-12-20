import Swal from 'sweetalert2';
import type { UsuarioInterfaz } from './interfaz/UsuarioInterfaz';
import type { LoginInterfaz } from './interfaz/LoginInterfaz';
import { useState } from 'react';

const normalizeEmail = (username: any) => username?.trim().toLowerCase();

const API_URL = import.meta.env.VITE_API_URL;

export async function register({ nombre, apellido, username, celular, password }: UsuarioInterfaz) {
  try {
    const usuario = { nombre, apellido, celular, username, password };

    const response = await fetch(`${API_URL}/auth/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario),
    });

    if (!response.ok) {
      const mensaje = await response.text();
      return { ok: false, error: mensaje || "No se pudo registrar el usuario." };
    }

    await Swal.fire({
      title: "Felicidades",
      icon: "success",
      text: "Se creó su cuenta",
      timer: 1200,
      showConfirmButton: false,
    });

    return { ok: true };
  } catch (error) {
    console.error("Error al registrar:", error);
    return { ok: false, error: "No se pudo conectar con el servidor." };
  }
}

export async function login({ username, password }: LoginInterfaz) {
  const API_URL = import.meta.env.VITE_API_URL;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: normalizeEmail(username),
        password: password,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: "Correo o contraseña incorrectos.",
      };
    }

    const data = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        error: data.message || 'Correo o contraseña incorrectos.',
      };
    }

    sessionStorage.setItem('sara_token', data.token);

    return {
      ok: true,
      user: {
        username,
      },
    };

  } catch (error) {
    console.error("Error en login:", error);

    return {
      ok: false,
      error: "No se pudo conectar con el servidor.",
    };
  }
}

export function getToken() {
  return sessionStorage.getItem('sara_token');
}

export function getRol() {
  const token = sessionStorage.getItem('sara_token');
  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));

    const rol = payload.roles?.[0];

    return rol;
  }
}

export function clearSession() {
  sessionStorage.removeItem('sara_token');
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  sessionStorage.clear();
}

export async function fetchAuth(endpoint: string, options: RequestInit = {}) {
  const token = getToken();

  const headers = new Headers(options.headers);

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
}

export async function cerrarSesion() {
  const token = localStorage.getItem("token");

  try {
    if (token) {
      await fetch(`${API_URL}/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    }
  } catch (error) {
    console.error("Error al cerrar sesión en el servidor:", error);
  } finally {
    clearSession();
  }
}