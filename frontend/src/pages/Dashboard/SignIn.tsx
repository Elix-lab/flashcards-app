import { Button } from "#components/ui/button";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClick = () => {
    setShowPassword(!showPassword);
  };

  return (
    <form className="flex flex-col justify-center gap-1.5 font-medium text-sm w-xl border border-border-card mx-auto mt-10 p-6 rounded-3xl bg-card">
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
            className="border border-border rounded-lg bg-card h-10 py-2.5 px-3 flex-1"
            required
          />
            <span className="cursor-pointer" onClick={handleClick}>
          {showPassword ? <FaRegEyeSlash size={20}/> : <FaRegEye size={20}/>}
        </span>
        </div>
      </div>
      {/* SignIn */}
      <Button
        type="submit"
        className="mt-2 cursor-pointer"
        // disabled={isLoading || emptyInput || !sameData}
      >
        {/* {isLoading ? (
          <span className="text-2xl font-bold animate-pulse">
            <ImSpinner2 size={36} className="animate-spin" />
          </span>
        ) : (
          mode.charAt(0).toUpperCase() + mode.slice(1)
        )} */}
        Sign in
      </Button>
    </form>
  );
};

export default SignIn;
