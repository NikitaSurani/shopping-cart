'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { getData, postData } from '@/lib/api';

interface Category { id: string; name: string; }

export default function AddProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', price: '', stock: '', categoryId: '', description: '' });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fields: { key: keyof typeof form; label: string; type: string; placeholder: string }[] = [
    { key: 'name', label: 'Product name', type: 'text', placeholder: 'Laptop Pro' },
    { key: 'price', label: 'Price (Rs.)', type: 'number', placeholder: '45000' },
    { key: 'stock', label: 'Stock quantity', type: 'number', placeholder: '10' },
    { key: 'description', label: 'Description', type: 'text', placeholder: 'Product description' },
  ];

  useEffect(() => {
    getData<Category[]>('categories').then(setCategories);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await postData('products', { ...form, price: Number(form.price), stock: Number(form.stock) });
      router.push('/products');
    } catch {
      setError('Failed to add product');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F3FF' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <button onClick={() => router.back()} style={{ border: '1px solid #EEEDFE', background: '#fff', borderRadius: '10px', padding: '8px 14px', color: '#534AB7', cursor: 'pointer', fontSize: '13px' }}>Back</button>
          <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', margin: 0 }}>Add product</h1>
        </div>

        <div style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', padding: '28px', maxWidth: '560px' }}>
          {error && <div style={{ background: '#FCEBEB', border: '1px solid #F09595', borderRadius: '10px', padding: '10px 14px', color: '#A32D2D', fontSize: '13px', marginBottom: '16px' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            {fields.map((field) => (
              <div key={field.key} style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#3C3489', display: 'block', marginBottom: '6px' }}>{field.label}</label>
                <input
                  type={field.type}
                  required
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #CECBF6', borderRadius: '10px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: '#26215C', background: '#fff' }}
                />
              </div>
            ))}

            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#3C3489', display: 'block', marginBottom: '6px' }}>Category</label>
              <select
                required
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', border: '1px solid #CECBF6', borderRadius: '10px', fontSize: '14px', outline: 'none', background: '#fff', color: '#26215C' }}
              >
                <option value="">Select category</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" onClick={() => router.back()} style={{ flex: 1, padding: '11px', border: '1px solid #CECBF6', borderRadius: '10px', background: '#fff', color: '#534AB7', fontSize: '14px', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" disabled={loading} style={{ flex: 1, padding: '11px', background: loading ? '#AFA9EC' : '#7F77DD', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer' }}>
                {loading ? 'Adding...' : 'Add product'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
