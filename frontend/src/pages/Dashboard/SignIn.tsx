/*
 * PÁGINA DE LOGIN ("/")
 * ---------------------
 * Formulario de email + contraseña.
 * Flujo al enviar: leer los inputs con FormData → validar con Zod (signInSchema)
 * → signIn() de Better Auth → si sale bien, ir a /dashboard.
 *
 * Los inputs son "no controlados": no tienen useState, se leen recién al hacer submit.
 */
import { Button } from "#components/ui/button";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { signIn } from "#lib/sign-in";
import { Link, useNavigate } from "react-router";
import { signInSchema } from "../../validation/auth.validation";
import { ImSpinner2 } from "react-icons/im";

const SignIn = () => {
  const navigate = useNavigate();
  // Alterna el input de contraseña entre type="password" y type="text" (botón del ojo).
  const [showPassword, setShowPassword] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    // Evita que el navegador recargue la página al enviar el form.
    e.preventDefault();
    setIsError(false);
    setIsLoading(true);
    // FormData lee los valores de los inputs usando su atributo `name`.
    const formData = new FormData(e.currentTarget);
    const userEmail = String(formData.get("email"));
    const userPassword = String(formData.get("password"));

    const validation = signInSchema.safeParse({
      email: userEmail,
      password: userPassword,
    });

    if (!validation.success) {
      setIsError(true);
      setIsLoading(false);
      return;
    }
    // Si las credenciales son correctas, Better Auth guarda la cookie de sesión.
    // `replace: true` para que "atrás" no vuelva al login.
    await signIn(userEmail, userPassword, {
      onSuccess: () => {
        setIsLoading(false);
        navigate("/dashboard", { replace: true });
      },
      onError: () => {
        setIsError(true);
        setIsLoading(false);
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm max-w-xl border border-border-card mx-auto mt-10 p-6 rounded-3xl bg-card"
    >
      <span className="font-semibold uppercase text-base">Sign In</span>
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
          <button className="cursor-pointer" tabIndex={0} type="button"  onClick={handleClick}>
            {showPassword ? (
              <FaRegEyeSlash size={20} />
            ) : (
              <FaRegEye size={20} />
            )}
          </button>
        </div>
      </div>
      {/* SignIn */}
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
          "Sign In"
        )}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error. Please try again
        </p>
      ) : null}
      <p className="mt-6 text-muted-foreground">
        Don't have an account?{" "}
        <Link to="/signup" className="text-text-accent font-light">
          click to create one
        </Link>
      </p>
    </form>
  );
};

export default SignIn;
