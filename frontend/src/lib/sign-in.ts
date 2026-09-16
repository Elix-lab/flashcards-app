import { authClient } from "./auth-client";

export const signIn = async (
  email: string,
  password: string,
  callbacks?: {
    onRequest?: () => void;
    onSuccess?: () => void;
    onError?: (ctx: any) => void;
  },
) => authClient.signIn.email({ email, password }, callbacks);
