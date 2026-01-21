import React from 'react';
import { Briefcase, FileText, Globe, Layout, ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CLIENT_SOLUTIONS } from '../constants';

const ClientDashboard: React.FC = () => {
  const { user } = useAuth();

  // Find the solutions for this specific client based on their companyId
  const clientData = CLIENT_SOLUTIONS.find(c => c.clientId === user?.companyId);

  if (!clientData) {
    return (
      <div className="min-h-screen pt-32 px-6 container mx-auto text-center relative z-10">
        <div className="bg-slate-900/50 border border-slate-700 rounded-2xl p-12 max-w-2xl mx-auto backdrop-blur-md">
            <Lock className="w-16 h-16 text-slate-600 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">Acceso Limitado</h2>
            <p className="text-slate-400 mb-6">
                No se encontraron servicios asociados a tu cuenta. Si crees que esto es un error, contacta a soporte.
            </p>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-bold transition-colors">
                Contactar Soporte
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 px-6 container mx-auto relative z-10 pb-20">
      <div className="mb-12 border-b border-slate-800 pb-8">
        <div className="flex items-center gap-4 mb-2">
             <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-500/20">
                 {clientData.clientName.substring(0,2).toUpperCase()}
             </div>
             <div>
                <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase block mb-1">Zona Cliente</span>
                <h1 className="text-4xl font-bold text-white">Hola, {user?.name}</h1>
             </div>
        </div>
        <p className="text-slate-400 mt-4 max-w-2xl ml-16">
            Bienvenido al ecosistema digital de <strong className="text-white">{clientData.clientName}</strong>. 
            Aquí tienes acceso directo a tus plataformas contratadas y documentación.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         {/* Services Column */}
         <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-400" /> Mis Plataformas Activas
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
                {clientData.apps.map((app, idx) => (
                    <a 
                        key={idx} 
                        href={app.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 hover:bg-slate-900/80 transition-all duration-300 flex flex-col h-full relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                            <ArrowRight className="w-5 h-5 text-blue-400" />
                        </div>

                        <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 mb-4 group-hover:scale-110 group-hover:bg-blue-900/20 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all">
                            {app.type === 'Portal' && <Globe className="w-6 h-6" />}
                            {app.type === 'App' && <Layout className="w-6 h-6" />}
                            {app.type === 'Dashboard' && <Briefcase className="w-6 h-6" />}
                        </div>
                        
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{app.title}</h4>
                        <p className="text-sm text-slate-400 flex-grow">
                            Acceso seguro mediante SSO corporativo. Click para iniciar sesión.
                        </p>
                        <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-green-500"></div>
                             <span className="text-xs text-green-400 font-medium">Servicio Activo</span>
                        </div>
                    </a>
                ))}
            </div>
         </div>

         {/* Sidebar / Info */}
         <div className="space-y-6">
             <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                 <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                     <FileText className="w-5 h-5 text-purple-400" /> Documentación
                 </h3>
                 <ul className="space-y-3">
                     <li className="flex items-center justify-between text-sm text-slate-400 hover:text-white cursor-pointer group p-2 rounded hover:bg-slate-800 transition-colors">
                         <span>Contrato de Servicio</span>
                         <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     </li>
                     <li className="flex items-center justify-between text-sm text-slate-400 hover:text-white cursor-pointer group p-2 rounded hover:bg-slate-800 transition-colors">
                         <span>Reporte de Uso (Marzo)</span>
                         <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     </li>
                     <li className="flex items-center justify-between text-sm text-slate-400 hover:text-white cursor-pointer group p-2 rounded hover:bg-slate-800 transition-colors">
                         <span>Facturas Pendientes</span>
                         <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                     </li>
                 </ul>
             </div>

             <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-500/20 rounded-2xl p-6">
                 <h4 className="font-bold text-white mb-2">¿Necesitas Ayuda?</h4>
                 <p className="text-sm text-slate-300 mb-4">
                     Nuestro equipo de soporte técnico está disponible para resolver dudas sobre tus implementaciones.
                 </p>
                 <button className="w-full py-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/50 rounded-lg text-sm font-bold transition-all">
                     Abrir Ticket
                 </button>
             </div>
         </div>
      </div>
    </div>
  );
};

export default ClientDashboard;