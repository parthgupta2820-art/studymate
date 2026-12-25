import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Guard from "./components/Guard";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Landing from "./pages/Landing";

function Home() {
  const { user, logout } = useAuth();
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-navy">Welcome, {user.name}</h1>
      <button onClick={logout} className="mt-4 underline">Log out</button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Guard><Login /></Guard>} />
          <Route path="/signup" element={<Guard><Signup /></Guard>} />
          <Route path="/dashboard" element={<Guard role="STUDENT"><Home /></Guard>} />
          <Route path="/admin" element={<Guard role="ADMIN"><Home /></Guard>} />
          <Route path="*" element={<Navigate to="/" />} />
          <Route path="/" element={<Guard><Landing /></Guard>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}