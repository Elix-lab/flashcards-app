/*
 * RUTAS DE LA APP
 * ---------------
 *   /           → SignIn (pública)
 *   /signup     → SignUp (pública)
 *   /dashboard  → Dashboard (protegida: topics + decks)
 *   /deck       → Deck (protegida, todavía en construcción)
 *
 * Las rutas protegidas están anidadas dentro de <ProtectedRoute />, que verifica
 * la sesión y, si no hay, redirige a "/". Si hay sesión, renderiza la ruta hija
 * en su <Outlet />.
 * AppLayout envuelve todo y solo pone el fondo y los márgenes.
 */
import { Route, Routes } from "react-router";
import { AppLayout } from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard/Dashboard";
import SignIn from "@/pages/Dashboard/SignIn";
import SignUp from "@/pages/Dashboard/SignUp";
import Deck from "@/pages/Dashboard/Deck";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProvidersRoute from "@/components/ProvidersRoute";

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        {/* Ruta "layout" sin path: no agrega nada a la URL, solo protege a sus hijas. */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProvidersRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/deck" element={<Deck />} />
          </Route>
        </Route>
      </Routes>
      {/* <Dashboard/> */}
    </AppLayout>
  );
}

export default App;
