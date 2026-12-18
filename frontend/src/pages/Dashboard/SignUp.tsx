/*
 * PÁGINA DE REGISTRO ("/signup")
 * ------------------------------
 * Formulario de nombre + email + contraseña.
 * Flujo al enviar: FormData → validar con Zod (signUpSchema) → signUp() de Better Auth
 * → si sale bien, el usuario ya queda logueado y se va a /dashboard.
 * Misma estructura que SignIn.tsx (inputs no controlados).
 */
import { Button } from "#components/ui/button";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { signUp } from "#lib/sign-up";
import { useNavigate, Link } from "react-router";
import { signUpSchema } from "../../validation/auth.validation";
import { ImSpinner2 } from "react-icons/im";

const SignUp = () => {
  let navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsError(false);
    setIsLoading(true);
    // FormData lee los valores de los inputs usando su atributo `name`
    // (ojo: el input de usuario se llama "username" pero se manda como `name`).
    const formData = new FormData(e.currentTarget);
    const userName = String(formData.get("username"));
    const userEmail = String(formData.get("email"));
    const userPassword = String(formData.get("password"));

    const validation = signUpSchema.safeParse({
      name: userName,
      email: userEmail,
      password: userPassword,
    });

    if (!validation.success) {
      setIsError(true);
      setIsLoading(false);
      console.error(validation.error);
      return;
    }

    // Crea el usuario en Better Auth; si sale bien, ya viene con la sesión iniciada.
    await signUp(userEmail, userName, userPassword, {
      onSuccess: async () => {
        setIsLoading(false);
        navigate("/dashboard");
      },
      onError: (ctx) => {
        setIsError(true);
        setIsLoading(false);
        console.error(ctx.error.message);
        return;
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm max-w-xl border border-border-card mx-auto mt-10 p-6 rounded-3xl bg-card"
    >
      <span className="font-semibold uppercase text-base">Sign Up</span>
      <div className="flex flex-col gap-y-0.5">
        {/* Username */}
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="userName"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            User name
          </label>
        </div>
        <input
          type="text"
          name="username"
          id="userName"
          maxLength={15}
          className="border border-border rounded-lg bg-card px-3 py-2.5 h-10 focus-within:border-none focus-within:outline-primary"
          required
        />
      </div>
      {/* email */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="email"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Email
          </label>
        </div>
        <input
          type="text"
          name="email"
          id="email"
          className="border border-border rounded-lg bg-card px-3 py-2.5 h-10 focus-within:border-none focus-within:outline-primary"
          required
        />
      </div>
      {/* Password */}
      <div className="flex flex-col gap-y-0.5">
        <div className="flex justify-between text-muted-foreground">
          <label
            htmlFor="password"
            className="px-1 after:content-['*'] after:ml-1 after:text-xs after:text-text-error"
          >
            Password
          </label>
        </div>
        <div className="focus-within:border-primary focus-within:border-2 focus-within:outline-1 focus-within:outline-white flex items-center gap-3 h-10 border border-border rounded-lg bg-card py-2.5 px-3">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            maxLength={128}
            className="flex-1 focus-within:outline-none"
            required
          />
          <button className="cursor-pointer" tabIndex={0} type="button" onClick={handleClick}>
            {showPassword ? (
              <FaRegEyeSlash size={20} />
            ) : (
              <FaRegEye size={20} />
            )}
          </button>
        </div>
      </div>
      {/* SignUp */}
      <Button
        type="submit"
        className="mt-2 cursor-pointer"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        ) : (
          "Sign Up"
        )}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error. Please try again
        </p>
      ) : null}
      <p className="mt-6 text-muted-foreground">
        Already have an account?{" "}
        <Link to="/" className="text-text-accent font-light">
          click to sign in
        </Link>
      </p>
    </form>
  );
};

export default SignUp;
