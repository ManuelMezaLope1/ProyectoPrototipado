
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

import * as auth from '../servicios/auth/AuthServicio';

interface Children {
  children: React.ReactNode;
}

interface AuthContextType {
  user: any;
  isAuthenticated: boolean;
  register: (data: any) => Promise<any>;
  login: (data: any) => Promise<any>;
  logout: () => void;
  saveAddress:()=>void;
  removeAddress: ()=>void;
  setDefaultAddress: ()=>void;
}

const AuthContexto = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: Children) {
  const [user, setUser] = useState(() => {
    const token = auth.getToken();

    if (!token) return null;

    return {
      username: null,
    };
  });

  const register = useCallback(async (data: any) => {
    const res = await auth.register(data);

    return res;
  }, []);

  const login = useCallback(async (data: any) => {
    const res = await auth.login(data);

    if (res.ok) {
      setUser(res.user);
    }

    return res;
  }, []);

  const logout = useCallback(async () => {
    await auth.clearSession();
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  }), [user, register, login, logout]);

  return (
    <AuthContexto.Provider value={value}>
      {children}
    </AuthContexto.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContexto);

  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  }

  return ctx;
}