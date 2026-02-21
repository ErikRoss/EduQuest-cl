import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ShoppingBag, Sword, Trophy, BrainCircuit, Shield, LogOut, Loader } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const { user, loading } = useUser();
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <aside className="sidebar">
            <div className="logo-container">
                <div className="logo-icon">⚔️</div>
                <div className="logo-text">EduQuest</div>
            </div>

            {!loading && user && (
                <div className="user-mini-profile">
                    <div className="avatar-circle">
                        <span role="img" aria-label="avatar">🧙‍♂️</span>
                    </div>
                    <div className="user-info">
                        <h4>{user.name}</h4>
                        <p className="level-badge">Lvl {user.level} {user.avatar}</p>
                    </div>
                </div>
            )}
            {loading && <div className="loader"><Loader className="spin" size={24} /></div>}

            <nav className="nav-menu">
                <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                    <LayoutDashboard size={20} />
                    <span>Hero Dashboard</span>
                </NavLink>
                <NavLink to="/marketplace" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                    <ShoppingBag size={20} />
                    <span>Marketplace</span>
                </NavLink>
                <NavLink to="/inventory" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                    <Sword size={20} />
                    <span>Inventory</span>
                </NavLink>
                <NavLink to="/leaderboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                    <Trophy size={20} />
                    <span>Leaderboard</span>
                </NavLink>
                <NavLink to="/quiz" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                    <BrainCircuit size={20} />
                    <span>Quiz Arena</span>
                </NavLink>
                <NavLink to="/parent-portal" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                    <Shield size={20} />
                    <span>Parent Portal</span>
                </NavLink>
            </nav>

            <button className="logout-btn" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Logout</span>
            </button>
        </aside>
    );
};

export default Sidebar;
