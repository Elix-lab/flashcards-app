/*
 * Contenedor de toda la app (se usa en App.tsx).
 * Solo define el fondo, el alto mínimo y los márgenes laterales.
 */
import type { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="mx-auto min-h-screen w-full bg-background px-4 py-4 md:px-10">
      {children}
    </div>
  );
}
