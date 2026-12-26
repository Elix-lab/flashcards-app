/*
 * RUTAS DE LA APP
 * ---------------
 *   /           → SignIn (pública)
 *   /signup     → SignUp (pública)
 *   /dashboard  → Dashboard (protegida: topics + decks)
 *   /decks/:id  → Cards (protegida: header del deck + sus cards)
 *
 * Las rutas protegidas están anidadas dentro de <ProtectedRoute />, que verifica
 * la sesión y, si no hay, redirige a "/". Si hay sesión, renderiza la ruta hija
 * en su <Outlet />.
 * AppLayout envuelve todo y solo pone el fondo y los márgenes.
 */
import { Route, Routes } from "react-router";
import { AppLayout } from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import SignIn from "@/pages/SignIn";
import SignUp from "@/pages/SignUp";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProvidersRoute from "@/components/ProvidersRoute";
import Cards from "@/pages/Cards";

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
            <Route path="/decks/:id" element={<Cards />} />
          </Route>
        </Route>
      </Routes>
      {/* <Dashboard/> */}
    </AppLayout>
  );
}

export default App;
