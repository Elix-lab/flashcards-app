import { Route, Routes } from "react-router";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import SignIn from "./pages/Dashboard/SignIn";
import SignUp from "./pages/Dashboard/SignUp";

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<SignIn/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
      {/* <Dashboard/> */}
    </AppLayout>
  );
}

export default App;
