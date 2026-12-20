/*
 * Envoltorio de authClient.signIn.email para usarlo desde SignIn.tsx.
 * Los callbacks permiten reaccionar al resultado:
 *   onRequest → arrancó el request, onSuccess → login OK, onError → falló (ctx.error tiene el detalle).
 * Si el login sale bien, Better Auth deja la cookie de sesión en el navegador.
 */
import { authClient } from "@/lib/auth-client";

export const signIn = async (
  email: string,
  password: string,
  callbacks?: {
    onRequest?: () => void;
    onSuccess?: () => void;
    onError?: (ctx: any) => void;
  },
) => authClient.signIn.email({ email, password }, callbacks);
