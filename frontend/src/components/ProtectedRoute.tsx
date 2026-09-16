import { Outlet, Navigate } from "react-router"
import { authClient } from "#lib/auth-client"
import { ImSpinner2 } from "react-icons/im"

const ProtectedRoute = () => {
    const {data: session, isPending} = authClient.useSession()

    if(isPending) {
        return (
            <div className="flex flex-col justify-center items-center h-dvh gap-3">
                <ImSpinner2  className="animate-spin" size={35}/>
                <span className="text-xl">Loading</span>
            </div>
        )
    }

    if(!session) {
        return <Navigate to='/' />
    }

    return <Outlet />
}

export default ProtectedRoute