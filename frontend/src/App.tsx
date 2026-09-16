import { Route, Routes } from "react-router";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import SignIn from "./pages/Dashboard/SignIn";
import SignUp from "./pages/Dashboard/SignUp";
import Deck from "./pages/Dashboard/Deck";
import ProtectedRoute from "#components/ProtectedRoute";

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/deck" element={<Deck />} />
        </Route>
      </Routes>
      {/* <Dashboard/> */}
    </AppLayout>
  );
}

export default App;
