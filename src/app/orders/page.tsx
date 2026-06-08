'use client';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getData } from '@/lib/api';

interface Order { id: string; total: number; status: string; createdAt: string; items: { product: { name: string }; quantity: number }[]; }

const statusColor: Record<string, string> = { DELIVERED: '#3B6D11', PENDING: '#854F0B', CANCELLED: '#A32D2D', SHIPPED: '#185FA5' };
const statusBg:    Record<string, string> = { DELIVERED: '#EAF3DE', PENDING: '#FAEEDA', CANCELLED: '#FCEBEB', SHIPPED: '#E6F1FB' };

export default function OrdersPage() {
  const [orders, setOrders]   = useState<Order[]>([]);
  const [filter, setFilter]   = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => { getData<Order[]>('orders').then(setOrders).finally(() => setLoading(false)); }, []);

  const statuses = ['ALL', 'PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
  const filtered = filter === 'ALL' ? orders : orders.filter(o => o.status === filter);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F3FF' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', marginBottom: '20px' }}>Orders</h1>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '7px 16px', borderRadius: '20px', cursor: 'pointer', fontSize: '13px', fontWeight: 500,
              background: filter === s ? '#7F77DD' : '#fff',
              color: filter === s ? '#fff' : '#888780',
              border: filter === s ? 'none' : '1px solid #EEEDFE',
            }}>{s}</button>
          ))}
        </div>

        {loading ? <p style={{ color: '#888780' }}>Loading...</p> : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#888780' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🧾</div>
            <p>No orders found</p>
          </div>
        ) : (
          <div style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F5F3FF' }}>
                  {['Order ID', 'Items', 'Total', 'Status', 'Date'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', textAlign: 'left', fontSize: '12px', color: '#888780', fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o.id} style={{ borderTop: '1px solid #EEEDFE' }}>
                    <td style={{ padding: '16px 20px', fontSize: '13px', color: '#7F77DD', fontWeight: 500 }}>#{o.id.slice(0, 8)}</td>
                    <td style={{ padding: '16px 20px', fontSize: '13px', color: '#26215C' }}>
                      {o.items.map(i => `${i.product.name} x${i.quantity}`).join(', ')}
                    </td>
                    <td style={{ padding: '16px 20px', fontSize: '13px', fontWeight: 500, color: '#26215C' }}>₹{o.total.toLocaleString()}</td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ background: statusBg[o.status] || '#EEEDFE', color: statusColor[o.status] || '#534AB7', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 500 }}>
                        {o.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px', fontSize: '13px', color: '#888780' }}>
                      {new Date(o.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
