import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from 'react-dom/client';
import './index.css';
import { Header, Login, Logout, ProtectedRoute } from "./components.jsx";
import { Guide, Chat } from "./pages.jsx";
import { AuthProvider } from "./contexts/authContext/index.jsx";

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div className={isLoginPage ? "" : "min-h-screen bg-wf-light"}>
      {!isLoginPage && <Header />}

      <div className={isLoginPage ? "" : "pt-16"}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/" element={<Navigate to="/chat" replace />} />
          <Route path="/guide" element={
            <ProtectedRoute><Guide /></ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute><Chat /></ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/chat" replace />} />
        </Routes>
      </div>
    </div>
  );
}

function Main() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<Main />);
