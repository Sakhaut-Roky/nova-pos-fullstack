import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Terminal, Play, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';

export const InteractiveDemo = () => {
  const { token, isAuthenticated } = useAuth();
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/stats');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const endpoints = [
    { name: 'GET /api/stats', path: '/api/stats', requiresAuth: false, desc: 'Fetch server statistics' },
    { name: 'GET /api/features', path: '/api/features', requiresAuth: false, desc: 'Fetch app feature list' },
    { name: 'GET /api/health', path: '/api/health', requiresAuth: false, desc: 'Check server uptime & health' },
    { name: 'GET /api/auth/me', path: '/api/auth/me', requiresAuth: true, desc: 'Fetch user profile (JWT protected)' },
  ];

  const handleTestEndpoint = async (path, requiresAuth) => {
    setSelectedEndpoint(path);
    setLoading(true);
    setResponse(null);
    setStatus(null);

    const headers = {};
    if (requiresAuth && token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const startTime = performance.now();
      const res = await fetch(path, { headers });
      const duration = Math.round(performance.now() - startTime);
      const data = await res.json();
      
      setStatus({ code: res.status, ok: res.ok, duration });
      setResponse(data);
    } catch (err) {
      setStatus({ code: 500, ok: false, duration: 0 });
      setResponse({ error: 'Failed to connect to backend server', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" style={{ padding: '4rem 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge" style={{ marginBottom: '0.75rem' }}>Live Playground</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
            Interactive REST API Sandbox
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Test live endpoints directly from your browser and view real-time JSON responses from the Node Express backend.
          </p>
        </div>

        <div className="glass-card" style={{
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: '1fr',
          maxWidth: '960px',
          margin: '0 auto'
        }}>
          {/* Header Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.5rem',
            background: 'rgba(0, 0, 0, 0.4)',
            borderBottom: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Terminal size={18} className="gradient-text" />
              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>Express API Console</span>
            </div>

            {status && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
                <span style={{
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 700,
                  background: status.ok ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                  color: status.ok ? '#34d399' : '#f87171'
                }}>
                  {status.code} {status.ok ? 'OK' : 'Unauthorized'}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{status.duration}ms</span>
              </div>
            )}
          </div>

          {/* Controls & Display */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', padding: '1.5rem', gap: '1.5rem' }}>
            {/* Endpoint Selector List */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                SELECT ENDPOINT
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {endpoints.map((ep) => (
                  <button
                    key={ep.path}
                    onClick={() => handleTestEndpoint(ep.path, ep.requiresAuth)}
                    style={{
                      textAlign: 'left',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: selectedEndpoint === ep.path ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-primary)',
                      border: `1px solid ${selectedEndpoint === ep.path ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{ep.name}</div>
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>{ep.desc}</div>
                    </div>
                    {ep.requiresAuth && !isAuthenticated && (
                      <span className="badge" style={{ fontSize: '0.65rem', background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', border: 'none' }}>
                        Auth Needed
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Output Viewer */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  RESPONSE BODY (JSON)
                </label>
                <button
                  onClick={() => handleTestEndpoint(selectedEndpoint, endpoints.find(e => e.path === selectedEndpoint)?.requiresAuth)}
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }}
                >
                  <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
                  <span>Execute</span>
                </button>
              </div>

              <div style={{
                flex: 1,
                minHeight: '220px',
                background: '#040711',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                border: '1px solid var(--border-color)',
                fontFamily: 'monospace',
                fontSize: '0.875rem',
                color: '#38bdf8',
                overflowX: 'auto'
              }}>
                {loading ? (
                  <div style={{ color: 'var(--text-muted)' }}>Executing request...</div>
                ) : response ? (
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    {JSON.stringify(response, null, 2)}
                  </pre>
                ) : (
                  <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '3rem' }}>
                    Click an endpoint to test live server response.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
