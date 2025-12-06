import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useAutoLogout } from '@/hooks/useAutoLogout';

// Pages
import { Login } from '@/pages/Auth/Login';
import { Register } from '@/pages/Auth/Register';

// Components
import { AuthNav } from '@/components/AuthNav';

function AppContent() {
  useAutoLogout();
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen bg-background">
      {isAuthPage ? (
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      ) : (
        <AuthNav />
      )}
      <Toaster position="top-right" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;