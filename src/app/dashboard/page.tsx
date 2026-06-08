'use client';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getData } from '@/lib/api';

interface Stats { totalOrders: number; revenue: number; totalProducts: number; totalUsers: number; recentOrders: Order[]; }
interface Order { id: string; user: { name: string }; total: number; status: string; createdAt: string; }

const statusColor: Record<string, string> = {
  DELIVERED: '#3B6D11', PENDING: '#854F0B', CANCELLED: '#A32D2D', SHIPPED: '#185FA5',
};
const statusBg: Record<string, string> = {
  DELIVERED: '#EAF3DE', PENDING: '#FAEEDA', CANCELLED: '#FCEBEB', SHIPPED: '#E6F1FB',
};

export default function DashboardPage() {
  const [stats, setStats]     = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getData<Stats>('dashboard/stats').then(setStats).catch(console.error).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total orders',   value: stats?.totalOrders   ?? 0, prefix: '' },
    { label: 'Revenue',        value: stats?.revenue       ?? 0, prefix: '₹' },
    { label: 'Total products', value: stats?.totalProducts ?? 0, prefix: '' },
    { label: 'Total users',    value: stats?.totalUsers    ?? 0, prefix: '' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F3FF' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', marginBottom: '24px' }}>Dashboard</h1>

        {loading ? (
          <p style={{ color: '#888780' }}>Loading...</p>
        ) : (
          <>
            {/* Stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '28px' }}>
              {statCards.map(s => (
                <div key={s.label} style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', padding: '20px' }}>
                  <p style={{ fontSize: '12px', color: '#888780', margin: '0 0 8px' }}>{s.label}</p>
                  <p style={{ fontSize: '26px', fontWeight: 600, color: '#7F77DD', margin: 0 }}>
                    {s.prefix}{s.value.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent orders */}
            <div style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', overflow: 'hidden' }}>
              <div style={{ padding: '18px 24px', borderBottom: '1px solid #EEEDFE' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 500, color: '#26215C', margin: 0 }}>Recent orders</h2>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F5F3FF' }}>
                    {['Order ID', 'Customer', 'Total', 'Status', 'Date'].map(h => (
                      <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: '12px', color: '#888780', fontWeight: 500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(stats?.recentOrders ?? []).map(o => (
                    <tr key={o.id} style={{ borderTop: '1px solid #EEEDFE' }}>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#7F77DD', fontWeight: 500 }}>#{o.id.slice(0,8)}</td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#26215C' }}>{o.user?.name}</td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#26215C' }}>₹{o.total.toLocaleString()}</td>
                      <td style={{ padding: '14px 20px' }}>
                        <span style={{ background: statusBg[o.status] || '#F5F3FF', color: statusColor[o.status] || '#534AB7', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 500 }}>
                          {o.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#888780' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
