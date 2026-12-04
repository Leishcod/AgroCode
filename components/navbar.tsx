'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSimulationStore } from '@/store/simulation-store';
import { useShallow } from 'zustand/react/shallow';
import {
  CloudRain,
  PlayCircle,
  BarChart3,
  BookOpen,
  LogOut,
  UserCheck,
  Building2,
  Scale
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { activeRole, logoutRole } = useSimulationStore(
    useShallow((state) => ({
      activeRole: state.activeRole,
      logoutRole: state.logoutRole,
    }))
  );

  const handleLogout = () => {
    logoutRole();
    router.push('/');
  };

  // Rutas contextuales permitidas estrictamente según el rol
  const getRoleRoutes = () => {
    if (activeRole === 'agricultor') {
      return [{ href: '/calculadora', label: 'V1: Calculadora del Agricultor', icon: CloudRain }];
    }
    if (activeRole === 'jurado') {
      return [
        { href: '/simulador', label: 'V2: Simulador de Evento', icon: PlayCircle },
        { href: '/metodologia', label: 'V4: Metodología', icon: BookOpen },
      ];
    }
    if (activeRole === 'aseguradora') {
      return [
        { href: '/aseguradora', label: 'V3: Dashboard Aseguradora', icon: BarChart3 },
        { href: '/metodologia', label: 'V4: Metodología', icon: BookOpen },
      ];
    }
    return [];
  };

  const allowedRoutes = getRoleRoutes();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo / Brand */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-lg shadow-sm">
            YS
          </div>
          <div>
            <span className="font-bold tracking-tight text-foreground text-lg block leading-tight">YakuSeguro</span>
            <p className="text-xs text-muted-foreground">CC Núcleo</p>
          </div>
        </Link>

        {/* Zona Central: Navegación Restringida por Rol */}
        <div className="hidden lg:flex items-center gap-2">
          {activeRole ? (
            <div className="flex items-center gap-2 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200">
              {/* Badge del Rol Activo */}
              {activeRole === 'agricultor' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold shadow-xs">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Rol: Agricultor</span>
                </div>
              )}
              {activeRole === 'jurado' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-100 text-blue-900 border border-blue-300 text-xs font-bold shadow-xs">
                  <Scale className="w-3.5 h-3.5 text-blue-700" />
                  <span>Rol: Jurado Evaluador</span>
                </div>
              )}
              {activeRole === 'aseguradora' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-100 text-indigo-900 border border-indigo-300 text-xs font-bold shadow-xs">
                  <Building2 className="w-3.5 h-3.5 text-indigo-700" />
                  <span>Rol: Aseguradora</span>
                </div>
              )}

              {/* Pestañas permitidas solo para ese rol */}
              <nav className="flex items-center gap-1 ml-1 border-l pl-2">
                {allowedRoutes.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-white text-slate-900 border shadow-xs'
                          : 'text-muted-foreground hover:bg-white/60 hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ) : null}
        </div>

        {/* Acciones del Extremo Derecho: Únicamente Cambiar Rol */}
        <div className="flex items-center gap-2">
          {activeRole && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold transition-all shadow-xs"
              title="Cerrar sesión de rol y volver a inicio"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cambiar Rol</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
