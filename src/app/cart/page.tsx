'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { getData, putData, deleteData, postData } from '@/lib/api';

interface CartItem { id: string; quantity: number; product: { id: string; name: string; price: number; image?: string }; }

export default function CartPage() {
  const router = useRouter();
  const [items, setItems]     = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  useEffect(() => { getData<CartItem[]>('cart').then(setItems).finally(() => setLoading(false)); }, []);

  async function updateQty(id: string, quantity: number) {
    if (quantity < 1) return;
    await putData(`cart/${id}`, { quantity });
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  }

  async function removeItem(id: string) {
    await deleteData(`cart/${id}`);
    setItems(prev => prev.filter(i => i.id !== id));
  }

  async function checkout() {
    setPlacing(true);
    try {
      await postData('orders/checkout', {});
      setItems([]);
      router.push('/orders');
    } catch { alert('Checkout failed'); } finally { setPlacing(false); }
  }

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F5F3FF' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#26215C', marginBottom: '24px' }}>My cart</h1>

        {loading ? <p style={{ color: '#888780' }}>Loading...</p> : items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#888780' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🛒</div>
            <p style={{ fontSize: '16px' }}>Your cart is empty</p>
            <a href="/products" style={{ color: '#7F77DD', fontWeight: 500 }}>Browse products</a>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>

            {/* Cart items */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {items.map(item => (
                <div key={item.id} style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', padding: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ width: '60px', height: '60px', background: '#EEEDFE', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', flexShrink: 0 }}>
                    Item
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: '#26215C', margin: '0 0 4px' }}>{item.product.name}</p>
                    <p style={{ fontSize: '16px', fontWeight: 600, color: '#7F77DD', margin: '0 0 10px' }}>₹{item.product.price.toLocaleString()}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{ width: '28px', height: '28px', border: '1px solid #CECBF6', borderRadius: '8px', background: '#EEEDFE', color: '#534AB7', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>-</button>
                      <span style={{ fontSize: '14px', fontWeight: 500, color: '#26215C', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{ width: '28px', height: '28px', border: '1px solid #CECBF6', borderRadius: '8px', background: '#EEEDFE', color: '#534AB7', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '16px', fontWeight: 600, color: '#26215C', margin: '0 0 8px' }}>₹{(item.product.price * item.quantity).toLocaleString()}</p>
                    <button onClick={() => removeItem(item.id)} style={{ border: 'none', background: 'none', color: '#E24B4A', fontSize: '12px', cursor: 'pointer' }}>🗑 Remove</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ width: '280px', flexShrink: 0 }}>
              <div style={{ background: '#fff', border: '1px solid #EEEDFE', borderRadius: '14px', padding: '20px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 500, color: '#26215C', marginBottom: '16px' }}>Order summary</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#888780', marginBottom: '10px' }}>
                  <span>Subtotal ({items.length} items)</span><span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#888780', marginBottom: '16px' }}>
                  <span>Shipping</span><span style={{ color: '#3B6D11' }}>Free</span>
                </div>
                <div style={{ borderTop: '1px solid #EEEDFE', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 600, color: '#26215C', marginBottom: '16px' }}>
                  <span>Total</span><span style={{ color: '#7F77DD' }}>₹{subtotal.toLocaleString()}</span>
                </div>
                <button onClick={checkout} disabled={placing} style={{ width: '100%', padding: '12px', background: placing ? '#AFA9EC' : '#7F77DD', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: 500, cursor: placing ? 'not-allowed' : 'pointer' }}>
                  {placing ? 'Placing order...' : 'Place order'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
