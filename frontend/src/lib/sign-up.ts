/*
 * Envoltorio de authClient.signUp.email para usarlo desde SignUp.tsx.
 * Crea el usuario y además lo deja logueado (Better Auth setea la cookie de sesión).
 * Mismos callbacks que sign-in.ts: onRequest / onSuccess / onError.
 */
import { authClient } from "@/lib/auth-client";

export const signUp = async (
  email: string,
  name: string,
  password: string,
  callbacks?: {
    onRequest?: () => void;
    onSuccess?: () => void;
    onError?: (ctx: any) => void;
  },
) =>
  authClient.signUp.email(
    {
      email,
      name,
      password,
    },
    callbacks,
  );
