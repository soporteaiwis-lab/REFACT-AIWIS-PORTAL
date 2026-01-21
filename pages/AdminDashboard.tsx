import React from 'react';
import { LayoutDashboard, Users, Settings, PlusCircle, ExternalLink, ShieldCheck, Database, Music } from 'lucide-react';
import { CLIENT_SOLUTIONS, PRODUCTS } from '../constants';
import { useAuth } from '../context/AuthContext';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen pt-32 px-6 container mx-auto pb-20 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-700/50 pb-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-rose-500/20 text-rose-400 text-xs font-bold rounded-full border border-rose-500/30 uppercase tracking-widest">
                Master Admin
              </span>
              <span className="text-slate-400 text-sm">v4.0.2</span>
           </div>
           <h1 className="text-4xl font-bold text-white flex items-center gap-3">
             <ShieldCheck className="w-10 h-10 text-cyan-400" />
             Bienvenido, {user?.name.split(' ')[0]}
           </h1>
        </div>
        <div className="flex gap-4 mt-4 md:mt-0">
           <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-600 transition-colors">
              <Settings className="w-4 h-4" /> Configuración
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold shadow-lg shadow-blue-500/20 transition-all">
              <PlusCircle className="w-4 h-4" /> Nuevo Cliente
           </button>
        </div>
      </div>
      
      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        <div className="bg-slate-900/50 backdrop-blur border border-slate-700 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Usuarios Totales</h3>
            <p className="text-4xl font-mono text-white">1,240</p>
            <div className="mt-2 text-xs text-green-400 flex items-center gap-1">
               <span className="bg-green-500/10 px-1 rounded">+12%</span> vs mes anterior
            </div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur border border-slate-700 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Licencias Activas</h3>
            <p className="text-4xl font-mono text-cyan-400">850</p>
            <p className="text-xs text-slate-500 mt-2">EduStudio + ArmonIA</p>
        </div>
        <div className="bg-slate-900/50 backdrop-blur border border-slate-700 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Portales Desplegados</h3>
            <p className="text-4xl font-mono text-purple-400">{CLIENT_SOLUTIONS.reduce((acc, curr) => acc + curr.apps.length, 0)}</p>
            <p className="text-xs text-slate-500 mt-2">En Google Cloud Run</p>
        </div>
         <div className="bg-slate-900/50 backdrop-blur border border-slate-700 p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Estado del Sistema</h3>
            <p className="text-2xl font-bold text-green-400 flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Operativo
            </p>
            <p className="text-xs text-slate-500 mt-2">Latencia API: 45ms</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
          {/* CLIENT PORTALS MANAGEMENT */}
          <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Database className="w-6 h-6 text-blue-400" /> Accesos Maestros
              </h2>
              <div className="space-y-4">
                  {CLIENT_SOLUTIONS.map((client) => (
                      <div key={client.clientId} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 hover:border-blue-500/30 transition-colors">
                          <div className="flex justify-between items-center mb-3">
                              <h3 className="font-bold text-white text-lg">{client.clientName}</h3>
                              <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{client.clientId}</span>
                          </div>
                          <div className="space-y-2">
                              {client.apps.map((app, idx) => (
                                  <div key={idx} className="flex items-center justify-between text-sm p-2 rounded hover:bg-slate-800/50 transition-colors group">
                                      <div className="flex items-center gap-2">
                                          <div className={`w-2 h-2 rounded-full ${app.type === 'Portal' ? 'bg-cyan-500' : app.type === 'App' ? 'bg-purple-500' : 'bg-orange-500'}`}></div>
                                          <span className="text-slate-300 group-hover:text-white">{app.title}</span>
                                      </div>
                                      <a href={app.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity">
                                          <ExternalLink className="w-4 h-4" />
                                      </a>
                                  </div>
                              ))}
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* PRODUCTS MANAGEMENT */}
          <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Music className="w-6 h-6 text-rose-400" /> Productos AIWIS
              </h2>
              <div className="space-y-4">
                  {PRODUCTS.map((product) => (
                      <div key={product.id} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex gap-4 hover:border-rose-500/30 transition-colors">
                          <div className="w-16 h-16 rounded-lg bg-slate-800 overflow-hidden flex-shrink-0">
                              <img src={product.image} alt={product.title} className="w-full h-full object-cover opacity-70" />
                          </div>
                          <div className="flex-grow">
                              <div className="flex justify-between items-start">
                                  <h3 className="font-bold text-white">{product.title}</h3>
                                  <button className="text-xs text-rose-400 hover:text-rose-300 underline">Editar</button>
                              </div>
                              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{product.description}</p>
                              <div className="mt-2 flex gap-2">
                                  {product.features.slice(0, 2).map((f, i) => (
                                      <span key={i} className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">
                                          {f.name}
                                      </span>
                                  ))}
                              </div>
                          </div>
                      </div>
                  ))}
                   <button className="w-full py-3 border border-dashed border-slate-700 rounded-xl text-slate-500 hover:text-white hover:border-slate-500 hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2">
                      <PlusCircle className="w-5 h-5" /> Agregar Nuevo Producto
                   </button>
              </div>
          </div>
      </div>
    </div>
  );
};

export default AdminDashboard;