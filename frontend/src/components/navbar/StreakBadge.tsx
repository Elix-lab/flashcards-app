/*
 * Lado derecho de la navbar.
 * El nombre viene del diseño original ("7 day streak" + avatar, que quedó comentado abajo).
 * Hoy solo tiene el botón "Sign out": cierra la sesión en Better Auth y vuelve a "/".
 */
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useNavigate } from "react-router";
import { useState } from "react";
import { ImSpinner2 } from "react-icons/im";

export function StreakBadge() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    // Borra la sesión en el backend y la cookie; al terminar bien navega al login.
    // (Si falla, isLoading queda en true y el spinner no se va.)
    await authClient.signOut({
      fetchOptions: { onSuccess: () => navigate("/") },
    });
    //   const {error} = await authClient.signOut();
    //   if(error) {
    //     console.error(error.message)
    //     setIsLoading(false)
    //     return
    //   }
    //   setIsLoading(false)
    //   navigate('/')
  };
  return (
    <div className="flex items-center gap-3">
      <Button className="cursor-pointer w-20" onClick={handleClick}>
        {isLoading ? (
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        ) : (
          "Sign out"
        )}
      </Button>
      {/* <div className="text-right">
        <p className="text-xs font-medium uppercase">
          Keep going
        </p>
        <p className="text-md font-bold text-text">7 day streak</p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-orange text-lg font-light">
        A
      </div> */}
    </div>
  );
}
