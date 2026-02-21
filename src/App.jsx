import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Inventory from './pages/Inventory';
import Leaderboard from './pages/Leaderboard';
import Quiz from './pages/Quiz';
import ParentPortal from './pages/ParentPortal';

function AppLayout({ children }) {
    return (
        <UserProvider>
            <div className="app-container">
                <Sidebar />
                <main className="main-content">
                    {children}
                </main>
            </div>
        </UserProvider>
    );
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route path="/" element={
                        <ProtectedRoute>
                            <AppLayout><Dashboard /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/marketplace" element={
                        <ProtectedRoute>
                            <AppLayout><Marketplace /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/inventory" element={
                        <ProtectedRoute>
                            <AppLayout><Inventory /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/leaderboard" element={
                        <ProtectedRoute>
                            <AppLayout><Leaderboard /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/quiz" element={
                        <ProtectedRoute>
                            <AppLayout><Quiz /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/parent-portal" element={
                        <ProtectedRoute>
                            <AppLayout><ParentPortal /></AppLayout>
                        </ProtectedRoute>
                    } />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
