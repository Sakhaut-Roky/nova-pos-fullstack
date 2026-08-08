import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Check, Sparkles } from 'lucide-react';

export const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const { openAuthModal, isAuthenticated } = useAuth();

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for individuals starting out with web apps.',
      monthlyPrice: '$0',
      yearlyPrice: '$0',
      features: ['Up to 1,000 API Requests/mo', 'Basic Authentication', 'Community Support', 'Single Node Server'],
      highlighted: false,
      cta: 'Get Started'
    },
    {
      name: 'Pro',
      description: 'Best for developers & growing full-stack applications.',
      monthlyPrice: '$19',
      yearlyPrice: '$15',
      features: ['Unlimited API Requests', 'JWT & OAuth Authentication', 'Priority Support', 'Cluster Express Scaling', 'Analytics Dashboard'],
      highlighted: true,
      cta: 'Start Pro Trial'
    },
    {
      name: 'Enterprise',
      description: 'Custom security and dedicated full-stack architecture.',
      monthlyPrice: '$49',
      yearlyPrice: '$39',
      features: ['Dedicated Instance', 'Custom SSO Integration', '24/7 SLA Support', 'Database Backup Automation'],
      highlighted: false,
      cta: 'Contact Sales'
    }
  ];

  return (
    <section id="pricing" style={{ padding: '5rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge" style={{ marginBottom: '0.75rem' }}>Flexible Pricing</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
            Simple, Transparent Plans
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
            Choose the plan that best fits your full stack application needs.
          </p>

          {/* Billing Switch */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: 'var(--bg-secondary)',
            padding: '4px',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-color)'
          }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '0.45rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: billingCycle === 'monthly' ? 'var(--accent-primary)' : 'transparent',
                color: billingCycle === 'monthly' ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              style={{
                padding: '0.45rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: billingCycle === 'yearly' ? 'var(--accent-primary)' : 'transparent',
                color: billingCycle === 'yearly' ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span>Yearly</span>
              <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', borderRadius: '4px' }}>Save 20%</span>
            </button>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'stretch'
        }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="glass-card"
              style={{
                padding: '2.25rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                borderColor: plan.highlighted ? 'var(--accent-primary)' : 'var(--border-color)',
                boxShadow: plan.highlighted ? 'var(--shadow-glow)' : 'var(--shadow-sm)'
              }}
            >
              {plan.highlighted && (
                <div style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--gradient-primary)',
                  color: '#ffffff',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '0.25rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}>
                  <Sparkles size={12} /> MOST POPULAR
                </div>
              )}

              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>{plan.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem', minHeight: '40px' }}>
                {plan.description}
              </p>

              <div style={{ marginBottom: '1.75rem' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>
                  {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>/month</span>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {plan.features.map((feat) => (
                  <li key={feat} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <Check size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => !isAuthenticated && openAuthModal('register')}
                className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} btn-full`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
