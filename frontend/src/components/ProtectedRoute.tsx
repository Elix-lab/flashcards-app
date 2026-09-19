import { Navigate, Outlet } from "react-router";
import { authClient } from "#lib/auth-client";
import { ImSpinner2 } from "react-icons/im";
import { useEffect, useState } from "react";

const ProtectedRoute = () => {
  const { data: session, isPending, refetch } = authClient.useSession();
  const [isCheckingSession, setIsCheckingSession] = useState(true);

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
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
