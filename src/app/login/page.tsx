'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { postData } from '@/lib/api';

type LoginResponse = {
  access_token: string;
  user: { id: string; name: string; email: string };
};

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const data = await postData<LoginResponse>('auth/login', form);
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch {
      setError('Invalid email or password');
    } finally { setLoading(false); }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '16px', padding: '40px 36px', width: '100%', maxWidth: '400px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: '#7F77DD', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '12px' }}>🛍</div>
          <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', margin: '0 0 4px' }}>Welcome back</h1>
          <p style={{ fontSize: '14px', color: '#888780', margin: 0 }}>Sign in to ShopERP</p>
        </div>

        {error && (
          <div style={{ background: '#FCEBEB', border: '1px solid #F09595', borderRadius: '10px', padding: '10px 14px', color: '#A32D2D', fontSize: '13px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: 500, color: '#3C3489', display: 'block', marginBottom: '6px' }}>Email address</label>
            <input
              type="email" required placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #CECBF6', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: '#26215C' }}
            />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: 500, color: '#3C3489', display: 'block', marginBottom: '6px' }}>Password</label>
            <input
              type="password" required placeholder="••••••••"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
              style={{ width: '100%', padding: '10px 14px', border: '1px solid #CECBF6', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: '#26215C' }}
            />
          </div>
          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '12px', background: loading ? '#AFA9EC' : '#7F77DD',
            color: '#fff', border: 'none', borderRadius: '10px', fontSize: '15px',
            fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer',
          }}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '13px', color: '#888780', marginTop: '20px' }}>
          Don&apos;t have an account?{' '}
          <a href="/register" style={{ color: '#7F77DD', fontWeight: 500, textDecoration: 'none' }}>Register</a>
        </p>
      </div>
    </div>
  );
}
