/*
 * Cliente de Better Auth para el frontend.
 * Habla con las rutas /api/auth/* del backend (backend/src/auth/auth.ts).
 * Se usa para:
 *   - signIn / signUp (ver sign-in.ts y sign-up.ts)
 *   - authClient.useSession() en ProtectedRoute (¿hay usuario logueado?)
 *   - authClient.signOut() en StreakBadge (botón "Sign out")
 */
import {createAuthClient} from 'better-auth/react'

export const authClient = createAuthClient({
    // Mismo origen que el frontend; el proxy/rewrite se encarga de llegar al backend.
    baseURL: window.location.origin,
    fetchOptions: {
        credentials: 'include'
    }
})
