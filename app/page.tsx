'use client';

import { useSimulationStore, UserRole } from '@/store/simulation-store';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  CloudRain,
  PlayCircle,
  BarChart3,
  BookOpen,
  ArrowRight,
  TrendingDown,
  CheckCircle2,
  Droplets,
  AlertTriangle,
  UserCheck,
  Building2,
  Scale,
  LogOut
} from 'lucide-react';

export default function HomeV0() {
  const { activeRole, setRole, logoutRole } = useSimulationStore();
  const router = useRouter();

  const handleSelectRole = (role: UserRole, targetRoute: string) => {
    setRole(role);
    router.push(targetRoute);
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          YakuSeguro <br />
          <span className="text-emerald-600 bg-clip-text">Seguro paramétrico agrícola ante El Niño Costero</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          Pago automático por lluvia verificada y un incentivo actuarial que reduce umbrales cuando el productor adopta adaptación hídrica.
          Calibrado para arroz cáscara en Piura con temporadas CHIRPS y estaciones SENAMHI.
        </p>

        {/* Storyline en 4 pasos */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
          <div className="p-3 bg-white border rounded-xl shadow-xs">
            <span className="text-xs font-bold text-rose-600">1. Problema</span>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-1">
              <Droplets className="w-4 h-4 text-blue-500" /> Lluvia extrema
            </p>
          </div>
          <div className="p-3 bg-white border rounded-xl shadow-xs">
            <span className="text-xs font-bold text-amber-600">2. Regla</span>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-1">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Umbral K (400 mm)
            </p>
          </div>
          <div className="p-3 bg-white border rounded-xl shadow-xs">
            <span className="text-xs font-bold text-emerald-600">3. Resultado</span>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Pago sin peritajes
            </p>
          </div>
          <div className="p-3 bg-white border rounded-xl shadow-xs">
            <span className="text-xs font-bold text-indigo-600">4. Negocio</span>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-1">
              <TrendingDown className="w-4 h-4 text-indigo-500" /> Prima y equilibrio
            </p>
          </div>
        </div>
      </div>

      {/* Aviso de Rol Activo si ya existe */}
      {activeRole && (
        <div className="mb-8 p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center">
              {activeRole === 'agricultor' && <UserCheck className="w-5 h-5" />}
              {activeRole === 'jurado' && <Scale className="w-5 h-5" />}
              {activeRole === 'aseguradora' && <Building2 className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">Sesión activa</span>
              <p className="text-sm font-bold text-white">
                Actualmente estás explorando con el <span className="text-emerald-400 uppercase">Rol {activeRole}</span>
              </p>
            </div>
          </div>
          <button
            onClick={logoutRole}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors border border-white/10"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar sesión de rol</span>
          </button>
        </div>
      )}

      {/* Selección Obligatoria de Roles */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">
          Paso 1: Selecciona el Rol con el que ingresarás
        </h2>
        <p className="text-sm text-slate-500">
          Cada rol tiene acceso exclusivo a su propia vista. No se pueden intercambiar las pantallas para mantener el aislamiento técnico.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* ROL 1: AGRICULTOR */}
        <Card className={`flex flex-col justify-between hover:shadow-xl transition-all border-2 ${
          activeRole === 'agricultor' ? 'border-emerald-500 bg-emerald-50/20 ring-2 ring-emerald-400/40' : 'border-slate-200 hover:border-emerald-400'
        } group`}>
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <CloudRain className="w-6 h-6" />
            </div>
            <Badge variant="outline" className="w-fit text-xs text-emerald-800 border-emerald-300 bg-emerald-50 mb-1 font-bold">
              Rol: Productor / Asesor de Campo
            </Badge>
            <CardTitle className="text-xl font-black text-slate-900">Calculadora del Agricultor (V1)</CardTitle>
            <CardDescription className="text-slate-600 text-xs sm:text-sm">
              ¿Cuánto pago y cuánto recibiría? Cotizador en tiempo real según hectáreas, umbral de activación y descuento por drenaje parcelario.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <button
              onClick={() => handleSelectRole('agricultor', '/calculadora')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors shadow-xs"
            >
              <span>Ingresar como Agricultor</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </CardContent>
        </Card>

        {/* ROL 2: JURADO EVALUADOR */}
        <Card className={`flex flex-col justify-between hover:shadow-xl transition-all border-2 ${
          activeRole === 'jurado' ? 'border-blue-500 bg-blue-50/20 ring-2 ring-blue-400/40' : 'border-slate-200 hover:border-blue-400'
        } group`}>
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <PlayCircle className="w-6 h-6" />
            </div>
            <Badge variant="outline" className="w-fit text-xs text-blue-800 border-blue-300 bg-blue-50 mb-1 font-bold">
              Rol: Jurado Calificador / Auditoría
            </Badge>
            <CardTitle className="text-xl font-black text-slate-900">Simulador de Evento (V2)</CardTitle>
            <CardDescription className="text-slate-600 text-xs sm:text-sm">
              ¿Cuándo y cuánto paga el seguro? Selecciona escenarios históricos CHIRPS, incluido El Niño Extraordinario 1997–98, o personaliza la lluvia.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <button
              onClick={() => handleSelectRole('jurado', '/simulador')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-xs"
            >
              <span>Ingresar como Jurado</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </CardContent>
        </Card>

        {/* ROL 3: ASEGURADORA */}
        <Card className={`flex flex-col justify-between hover:shadow-xl transition-all border-2 ${
          activeRole === 'aseguradora' ? 'border-indigo-500 bg-indigo-50/20 ring-2 ring-indigo-400/40' : 'border-slate-200 hover:border-indigo-400'
        } group`}>
          <CardHeader>
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <BarChart3 className="w-6 h-6" />
            </div>
            <Badge variant="outline" className="w-fit text-xs text-indigo-800 border-indigo-300 bg-indigo-50 mb-1 font-bold">
              Rol: Aseguradora / Entidad Financiera
            </Badge>
            <CardTitle className="text-xl font-black text-slate-900">Dashboard Aseguradora (V3)</CardTitle>
            <CardDescription className="text-slate-600 text-xs sm:text-sm">
              ¿Gana o pierde el negocio? Analiza la cartera de 1,000 pólizas, el punto de equilibrio en 600 pólizas y el reaseguro ante catástrofes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <button
              onClick={() => handleSelectRole('aseguradora', '/aseguradora')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-xs"
            >
              <span>Ingresar como Aseguradora</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Banner de Metodología V4 */}
      <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-emerald-400 text-sm">Documentación Metodológica (V4)</span>
          </div>
          <h3 className="text-xl font-bold">Fórmulas Actuariales y Fuentes Satelitales</h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Detalle de la función lineal por tramos P(R), calibración con CHIRPS/SENAMHI y mitigación del riesgo de base.
          </p>
        </div>
        <button
          onClick={() => {
            if (!activeRole) setRole('jurado');
            router.push('/metodologia');
          }}
          className="whitespace-nowrap px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs sm:text-sm font-semibold transition-colors border border-slate-600 flex items-center gap-2"
        >
          <span>Auditar Metodología</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
