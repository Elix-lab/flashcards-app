/*
 * PROTECCIÓN DE RUTAS
 * -------------------
 * Envuelve las rutas que requieren estar logueado (ver App.tsx).
 *   - Mientras verifica la sesión → spinner de "Loading".
 *   - Sin sesión → redirige a "/" (SignIn).
 *   - Con sesión → renderiza la ruta hija mediante <Outlet />.
 *
 * Esto es solo para la UI: la seguridad real está en el backend (requireAuth),
 * que rechaza con 401 cualquier request sin sesión.
 */
import { Navigate, Outlet } from "react-router";
import { authClient } from "@/lib/auth-client";
import { ImSpinner2 } from "react-icons/im";
import { useEffect, useState } from "react";

const ProtectedRoute = () => {
  // useSession lee la sesión (puede venir de un caché de Better Auth).
  const { data: session, isPending, refetch } = authClient.useSession();
  // Bandera propia para esperar a que termine el refetch de abajo.
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // Al montar, se fuerza un refetch para no confiar en una sesión vieja del caché
  // (ej: justo después de hacer login o logout).
  useEffect(() => {
    const refreshSession = async () => {
      await refetch();
      setIsCheckingSession(false);
    };

    refreshSession();
  }, [refetch]);

  if (isPending || isCheckingSession) {
    return (
      <div className="flex flex-col justify-center items-center h-dvh gap-3">
        <ImSpinner2 className="animate-spin" size={35} />
        <span className="text-xl">Loading</span>
      </div>
    );
  }

  if (!session) {
    // `replace` reemplaza la entrada del historial, así "atrás" no vuelve a la ruta protegida.
    return <Navigate to="/" replace />;
  }

  // Outlet = "acá va la ruta hija que matcheó" (Dashboard o Decks).
  return <Outlet />;
};

export default ProtectedRoute;
