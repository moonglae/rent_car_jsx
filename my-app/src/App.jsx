import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Cars from './pages/Cars';
import Booking from './pages/Booking';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Welcome from './pages/Welcome';
import Navbar from './components/Navbar';
import { ThemeProvider } from './components/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './firebase-config';
import { AuthProvider } from './auth-context'; // ✅ правильний імпорт

export default function App() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div className="text-white text-center mt-10">Завантаження...</div>;
  }

  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <div className="min-h-screen transition-colors duration-300">
            {user && <Navbar />}

            <Routes>
              {!user ? (
                <>
                  <Route path="/" element={<Welcome />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </>
              ) : (
                <>
                  <Route path="/" element={<Home />} />
                  <Route
                    path="/cars"
                    element={
                      <ProtectedRoute>
                        <Cars />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/booking"
                    element={
                      <ProtectedRoute>
                        <Booking />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </>
              )}
            </Routes>
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}
