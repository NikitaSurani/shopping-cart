'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { postData } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fields: { key: keyof typeof form; label: string; type: string; placeholder: string }[] = [
    { key: 'name', label: 'Full name', type: 'text', placeholder: 'Raj Patel' },
    { key: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com' },
    { key: 'password', label: 'Password', type: 'password', placeholder: 'Password' },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await postData('auth/register', form);
      router.push('/login');
    } catch {
      setError('Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '16px', padding: '40px 36px', width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: '#7F77DD', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', color: '#fff', marginBottom: '12px' }}>SE</div>
          <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', margin: '0 0 4px' }}>Create account</h1>
          <p style={{ fontSize: '14px', color: '#888780', margin: 0 }}>Join ShopERP today</p>
        </div>

        {error && (
          <div style={{ background: '#FCEBEB', border: '1px solid #F09595', borderRadius: '10px', padding: '10px 14px', color: '#A32D2D', fontSize: '13px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div key={field.key} style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#3C3489', display: 'block', marginBottom: '6px' }}>{field.label}</label>
              <input
                type={field.type}
                required
                placeholder={field.placeholder}
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', border: '1px solid #CECBF6', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: '#26215C' }}
              />
            </div>
          ))}

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', background: loading ? '#AFA9EC' : '#7F77DD', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', marginTop: '8px' }}>
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '13px', color: '#888780', marginTop: '20px' }}>
          Already have an account?{' '}
          <a href="/login" style={{ color: '#7F77DD', fontWeight: 500, textDecoration: 'none' }}>Sign in</a>
        </p>
      </div>
    </div>
  );
}
