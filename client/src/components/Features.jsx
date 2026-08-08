import React, { useState, useEffect } from 'react';
import { Zap, ShieldCheck, Palette, Activity, CheckCircle } from 'lucide-react';

const iconMap = {
  Zap: Zap,
  ShieldCheck: ShieldCheck,
  Palette: Palette,
  Activity: Activity
};

export const Features = () => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/features')
      .then(res => res.json())
      .then(data => {
        setFeatures(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load features', err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="features" style={{ padding: '5rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge" style={{ marginBottom: '0.75rem' }}>Architecture</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
            Built with Modern Full-Stack Best Practices
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Explore how the React client communicates cleanly with the Express REST API backend.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.75rem'
        }}>
          {features.map((feature) => {
            const IconComponent = iconMap[feature.icon] || CheckCircle;
            return (
              <div 
                key={feature.id} 
                className="glass-card" 
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  position: 'relative'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(99, 102, 241, 0.12)',
                  color: 'var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconComponent size={24} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
