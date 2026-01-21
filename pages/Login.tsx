import React, { useState } from 'react';
import { Lock, ArrowRight, Chrome } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const success = login(email, password);
    if (success) {
      // Check role to redirect appropriately
      if (email.includes('aiwis')) {
        navigate('/admin');
      } else {
        navigate('/client');
      }
    } else {
      setError('Credenciales inválidas. Intenta con aiwis@aiwis.ai / 1234');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4 relative">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] -z-10"></div>

      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-md border border-slate-700 rounded-2xl p-8 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-8 relative z-10">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-700 shadow-inner group cursor-pointer hover:border-cyan-500 transition-colors">
             <Lock className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Acceso Seguro AIWIS</h2>
          <p className="text-slate-400 text-sm">Ingresa tus credenciales para acceder a los paneles de administración.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs p-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email Corporativo</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-700"
              placeholder="nombre@aiwis.cl"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Contraseña</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-700"
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1">
            Iniciar Sesión <ArrowRight className="w-4 h-4" />
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-700"></div>
            <span className="flex-shrink-0 mx-4 text-slate-500 text-xs uppercase">O continúa con</span>
            <div className="flex-grow border-t border-slate-700"></div>
          </div>

          <button 
            type="button" 
            onClick={loginWithGoogle}
            className="w-full bg-white text-slate-900 font-bold py-3 rounded-lg shadow hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
          >
            <Chrome className="w-4 h-4" /> Google Workspace
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;