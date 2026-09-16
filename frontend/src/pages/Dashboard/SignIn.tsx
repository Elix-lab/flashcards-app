import { Button } from "#components/ui/button";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { signIn } from "#lib/sign-in";
import { Link, useNavigate } from "react-router";
import { signInSchema } from "../../validation/auth.validation";
import { ImSpinner2 } from "react-icons/im";

const SignIn = () => {
  let navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false);
  const [isError, setIsError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsError(false)
    setIsLoading(true)
    const formData = new FormData(e.currentTarget);
    const userEmail = String(formData.get("email"));
    const userPassword = String(formData.get("password"));

    const validation = signInSchema.safeParse({
        email: userEmail,
        password: userPassword,
    })

    if(!validation.success) {
        setIsError(true)
        setIsLoading(false)
        return
    }

    await signIn(userEmail, userPassword, {
        onSuccess: () => {
            setIsLoading(false)
            navigate('/dashboard')
        },
        onError: (ctx)=>{
            setIsError(true)
            setIsLoading(false)
            console.error(ctx.error.message)
            return
        },
    })
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-1.5 font-medium text-sm w-xl border border-border-card mx-auto mt-10 p-6 rounded-3xl bg-card"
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
        <div className="flex items-center gap-3">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            maxLength={128}
            className="border border-border rounded-lg bg-card h-10 py-2.5 px-3 flex-1"
            required
          />
          <span className="cursor-pointer" onClick={handleClick}>
            {showPassword ? (
              <FaRegEyeSlash size={20} />
            ) : (
              <FaRegEye size={20} />
            )}
          </span>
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
        ) :
        'Sign In'}
      </Button>
      {isError ? (
        <p className="mx-auto text-xs text-text-error">
          Error. Please try again
        </p>
      ) : null}
      <p className="mt-6 text-muted-foreground">Don't have an account? <Link to='/signup' className="text-text-accent font-light">click to create one</Link></p>
    </form>
  );
};

export default SignIn;
