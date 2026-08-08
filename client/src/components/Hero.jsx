import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, ShieldCheck, Cpu, Database, Flame, Server, Activity, Users } from 'lucide-react';

export const Hero = () => {
  const { openAuthModal, isAuthenticated, user } = useAuth();
  const [stats, setStats] = useState({ totalUsers: 1241, activeSessions: 184, uptimePercentage: '99.98%' });

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.log('Using default stats', err));
  }, []);

  return (
    <section style={{
      position: 'relative',
      padding: '5rem 0 4rem 0',
      overflow: 'hidden'
    }}>
      {/* Background glow circle */}
      <div style={{
        position: 'absolute',
        top: '-150px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '600px',
        background: 'var(--gradient-glow)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div className="badge animate-float" style={{ marginBottom: '1.5rem' }}>
          <Flame size={14} color="#f59e0b" />
          <span>Full Stack React + Node Express Platform</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
          fontWeight: 800,
          marginBottom: '1.25rem',
          letterSpacing: '-0.03em'
        }}>
          Build Modern Web Apps with <br />
          <span className="gradient-text">React & Node Backend Integration</span>
        </h1>

        <p style={{
          fontSize: '1.15rem',
          color: 'var(--text-secondary)',
          maxWidth: '720px',
          margin: '0 auto 2.5rem auto'
        }}>
          A complete production-ready foundation featuring dynamic authentication, 
          REST API connectivity, real-time backend counters, and glassmorphic UI aesthetics.
        </p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '3.5rem'
        }}>
          {isAuthenticated ? (
            <a href="#dashboard" className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
              <span>Go to Your Dashboard ({user.name})</span>
              <ArrowRight size={18} />
            </a>
          ) : (
            <button 
              onClick={() => openAuthModal('register')} 
              className="btn btn-primary"
              style={{ padding: '0.85rem 2rem' }}
            >
              <span>Get Started Free</span>
              <ArrowRight size={18} />
            </button>
          )}

          <a href="#demo" className="btn btn-secondary" style={{ padding: '0.85rem 1.75rem' }}>
            <Server size={18} />
            <span>Test Backend API</span>
          </a>
        </div>

        {/* Dynamic Backend Stats Pills */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          maxWidth: '840px',
          margin: '0 auto'
        }}>
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', color: 'var(--accent-primary)' }}>
              <Users size={20} />
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stats.totalUsers.toLocaleString()}</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Registered Users</span>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
              <Activity size={20} />
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stats.activeSessions}</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Active Backend Sessions</span>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', color: 'var(--accent-emerald)' }}>
              <ShieldCheck size={20} />
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{stats.uptimePercentage}</span>
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>API Uptime Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
};
