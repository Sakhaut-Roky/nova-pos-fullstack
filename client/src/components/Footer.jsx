import React from 'react';
import { Layers, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '3.5rem 0 2rem 0',
      color: 'var(--text-secondary)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          <div>
            <a href="#" className="logo" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <div className="logo-icon">
                <Layers size={18} />
              </div>
              <span>Nova<span className="gradient-text">Pulse</span></span>
            </a>
            <p style={{ fontSize: '0.875rem', lineHeight: '1.6' }}>
              Full Stack React & Node Express web application built with modern glassmorphism design and token auth.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '0.95rem' }}>Tech Stack</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>React 19 & Vite</li>
              <li>Node.js & Express</li>
              <li>JWT Authentication</li>
              <li>Lucide Icons</li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '0.95rem' }}>Resources</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>Features</a></li>
              <li><a href="#demo" style={{ color: 'inherit', textDecoration: 'none' }}>REST API Console</a></li>
              <li><a href="#pricing" style={{ color: 'inherit', textDecoration: 'none' }}>Pricing Plans</a></li>
            </ul>
          </div>
        </div>

        <div style={{
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem'
        }}>
          <div>© {new Date().getFullYear()} NovaPulse. Created for Full Stack React Project.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Built with <Heart size={14} color="#ef4444" fill="#ef4444" /> using React & Express
          </div>
        </div>
      </div>
    </footer>
  );
};
