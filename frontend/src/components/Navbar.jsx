import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Twitter, LayoutDashboard, BarChart3, LogIn, LogOut, Sparkles } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass-panel" style={{
      margin: '20px auto',
      maxWidth: '1200px',
      padding: '14px 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: '20px',
      zIndex: 100
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #38bdf8, #a855f7)',
          padding: '10px',
          borderRadius: '12px',
          display: 'flex',
          boxShadow: '0 0 15px rgba(56, 189, 248, 0.4)'
        }}>
          <Twitter size={22} color="#fff" />
        </div>
        <div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
            Twitter<span style={{ color: 'var(--accent-blue)' }}>Sentiment</span>
          </span>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={10} color="#a855f7" /> ML-Powered Insights
          </div>
        </div>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link to="/" style={{
          color: isActive('/') ? 'var(--accent-blue)' : 'var(--text-secondary)',
          fontWeight: isActive('/') ? '600' : '400',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'color 0.2s'
        }}>
          Home
        </Link>
        <Link to="/dashboard" style={{
          color: isActive('/dashboard') ? 'var(--accent-blue)' : 'var(--text-secondary)',
          fontWeight: isActive('/dashboard') ? '600' : '400',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'color 0.2s'
        }}>
          <LayoutDashboard size={16} /> Dashboard
        </Link>
        <Link to="/analytics" style={{
          color: isActive('/analytics') ? 'var(--accent-blue)' : 'var(--text-secondary)',
          fontWeight: isActive('/analytics') ? '600' : '400',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'color 0.2s'
        }}>
          <BarChart3 size={16} /> Analytics
        </Link>

        {user ? (
          <button onClick={onLogout} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <LogOut size={16} /> Logout ({user.username})
          </button>
        ) : (
          <Link to="/login" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <LogIn size={16} /> Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
