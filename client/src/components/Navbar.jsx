import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Layers, LogIn, UserPlus, LogOut, User, Sun, Moon } from 'lucide-react';

export const Navbar = ({ theme, toggleTheme }) => {
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#" className="logo">
          <div className="logo-icon">
            <Layers size={20} />
          </div>
          <span>Nova<span className="gradient-text">Pulse</span></span>
        </a>

        <nav>
          <ul className="nav-links">
            <li><a href="#tasks" className="nav-link">Task Workspace</a></li>
            <li><a href="#features" className="nav-link">Features</a></li>
            <li><a href="#demo" className="nav-link">Live API Demo</a></li>
            <li><a href="#pricing" className="nav-link">Pricing</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button 
            onClick={toggleTheme} 
            className="btn btn-secondary btn-sm"
            title="Toggle theme"
            style={{ borderRadius: '50%', padding: '0.55rem' }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'var(--bg-glass)',
                padding: '0.4rem 0.8rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-color)',
                fontSize: '0.875rem'
              }}>
                <User size={16} className="gradient-text" />
                <span style={{ fontWeight: 600 }}>{user.name}</span>
                <span className="badge" style={{ fontSize: '0.7rem', padding: '0.1rem 0.5rem' }}>{user.role}</span>
              </div>
              <button 
                onClick={logout} 
                className="btn btn-secondary btn-sm"
                title="Sign Out"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => openAuthModal('login')} 
                className="btn btn-secondary btn-sm"
              >
                <LogIn size={16} />
                <span>Sign In</span>
              </button>
              <button 
                onClick={() => openAuthModal('register')} 
                className="btn btn-primary btn-sm"
              >
                <UserPlus size={16} />
                <span>Sign Up</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
