import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  loginWithGoogle: () => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    // Credenciales Maestras (Hardcoded for Demo)
    if (email === 'aiwis@aiwis.ai' && password === '1234') {
      setUser({
        id: 'master-admin',
        name: 'Armin Wildo (CEO)',
        email: email,
        role: 'admin',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
      });
      return true;
    }
    
    // Simulación de Cliente para demo
    if (email === 'cliente@demo.cl' && password === '1234') {
        setUser({
            id: 'client-demo',
            name: 'Gerente Demo',
            email: email,
            role: 'client',
            companyId: 'simpledata'
        });
        return true;
    }

    return false;
  };

  const loginWithGoogle = () => {
    console.log("Iniciando flujo de autenticación con Google (Simulado)...");
    // Aquí iría la integración real con Firebase/Google Auth
    alert("Simulación: Redirigiendo a Google Accounts...");
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};