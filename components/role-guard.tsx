'use client';

import { useSimulationStore, UserRole } from '@/store/simulation-store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ShieldAlert, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  roleName: string;
  roleIcon?: string;
  children: React.ReactNode;
}

export function RoleGuard({ allowedRoles, roleName, roleIcon = '🔒', children }: RoleGuardProps) {
  const { activeRole, setRole } = useSimulationStore();
  const router = useRouter();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center items-center">
        <div className="text-sm text-muted-foreground animate-pulse">Verificando credenciales de rol...</div>
      </div>
    );
  }

  const isAuthorized = activeRole !== null && allowedRoles.includes(activeRole);

  if (!isAuthorized) {
    const targetPrimaryRole = allowedRoles[0];

    return (
      <div className="container mx-auto px-4 py-16 max-w-xl">
        <Card className="border-amber-200 bg-amber-50/40 shadow-lg text-center p-4">
          <CardHeader className="pb-3">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2 shadow-xs text-2xl">
              <ShieldAlert className="w-8 h-8 text-amber-600" />
            </div>
            <CardTitle className="text-2xl font-black text-slate-900 tracking-tight">
              Acceso Restringido por Rol
            </CardTitle>
            <CardDescription className="text-slate-600 text-sm mt-1">
              Esta pantalla está configurada con acceso exclusivo para el rol: <br />
              <strong className="text-slate-900 text-base">{roleIcon} {roleName}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-2">
            <div className="p-3.5 rounded-xl bg-white border border-amber-200 text-xs text-slate-700 text-left space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tu estado actual:</span>
                <span className="font-bold text-slate-900">
                  {activeRole ? `Rol ${activeRole.toUpperCase()}` : 'Sin rol seleccionado'}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground pt-1 border-t">
                Por política de aislamiento de la plataforma, las vistas no se pueden intercambiar libremente para garantizar la separación de responsabilidades entre el productor, el evaluador y la entidad aseguradora.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {targetPrimaryRole && (
                <Button
                  onClick={() => {
                    setRole(targetPrimaryRole);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-2 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Ingresar como {roleName}</span>
                </Button>
              )}

              <Button
                variant="outline"
                onClick={() => {
                  router.push('/');
                }}
                className="border-slate-300 hover:bg-white text-slate-700 flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al Selector de Roles</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}

