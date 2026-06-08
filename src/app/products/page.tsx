'use client';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getData, postData } from '@/lib/api';

interface Product { id: string; name: string; price: number; stock: number; image?: string; category: { name: string }; }

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch]     = useState('');
  const [loading, setLoading]   = useState(true);
  const [msg, setMsg]           = useState('');

  useEffect(() => { getData<Product[]>('products').then(setProducts).finally(() => setLoading(false)); }, []);

  async function addToCart(productId: string) {
    try {
      await postData('cart', { productId, quantity: 1 });
      setMsg('Added to cart!');
      setTimeout(() => setMsg(''), 2000);
    } catch { setMsg('Failed to add'); }
  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F3FF' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', margin: 0 }}>Products</h1>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              placeholder="Search products..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ padding: '9px 14px', border: '1px solid #CECBF6', borderRadius: '10px', fontSize: '14px', outline: 'none', width: '220px', background: '#fff', color: '#26215C' }}
            />
            <a href="/products/add" style={{ padding: '9px 18px', background: '#7F77DD', color: '#fff', borderRadius: '10px', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
              + Add product
            </a>
          </div>
        </div>

        {msg && (
          <div style={{ background: '#EAF3DE', border: '1px solid #C0DD97', borderRadius: '10px', padding: '10px 16px', color: '#3B6D11', fontSize: '13px', marginBottom: '16px' }}>
            {msg}
          </div>
        )}

        {loading ? <p style={{ color: '#888780' }}>Loading...</p> : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
            {filtered.map(p => (
              <div key={p.id} style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', overflow: 'hidden' }}>
                <div style={{ height: '120px', background: '#EEEDFE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>
                  Product
                </div>
                <div style={{ padding: '14px' }}>
                  <p style={{ fontSize: '14px', fontWeight: 500, color: '#26215C', margin: '0 0 2px' }}>{p.name}</p>
                  <p style={{ fontSize: '12px', color: '#AFA9EC', margin: '0 0 6px' }}>{p.category?.name}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 600, color: '#7F77DD' }}>₹{p.price.toLocaleString()}</span>
                    <span style={{ fontSize: '11px', color: p.stock > 0 ? '#3B6D11' : '#A32D2D', background: p.stock > 0 ? '#EAF3DE' : '#FCEBEB', padding: '2px 8px', borderRadius: '20px' }}>
                      {p.stock > 0 ? `Stock: ${p.stock}` : 'Out of stock'}
                    </span>
                  </div>
                  <button
                    onClick={() => addToCart(p.id)}
                    disabled={p.stock === 0}
                    style={{ width: '100%', padding: '9px', background: p.stock > 0 ? '#EEEDFE' : '#F1EFE8', color: p.stock > 0 ? '#534AB7' : '#B4B2A9', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: 500, cursor: p.stock > 0 ? 'pointer' : 'not-allowed' }}
                  >
                    🛒 Add to cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
