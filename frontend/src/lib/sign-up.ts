import { authClient } from "./auth-client";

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
