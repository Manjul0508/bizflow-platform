import React, { useState } from 'react'

const DemoPOS = ({ onExit }) => {
  const [step, setStep] = useState('start')
  const [cart, setCart] = useState([])
  const [notification, setNotification] = useState(null)

  const menuItems = [
    { id: 1, name: 'Special Chai ☕', price: 10 },
    { id: 2, name: 'Filter Coffee ☕', price: 20 },
    { id: 3, name: 'Aloo Patty 🥐', price: 15 },
    { id: 4, name: 'Cheese Burger 🍔', price: 45 },
    { id: 5, name: 'Veg Pizza 🍕', price: 99 },
    { id: 6, name: 'Cold Drink 🥤', price: 20 },
  ]

  const showNotification = (msg) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 3000)
  }

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id)
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
    } else {
      setCart([...cart, { ...item, qty: 1 }])
    }
    showNotification(`${item.name} added!`)
    if (step === 'tour2') setStep('tour3')
  }

  const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0)

  return (
    <div style={{ height: '100vh', background: step === 'start' ? 'var(--bg-dark)' : 'white', position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 2000 }}>
      {step === 'start' && (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center', color: 'white' }}>
          <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem' }}>Demo Cafe <span style={{ color: 'var(--primary)' }}>POS</span></h1>
          <p style={{ color: '#94a3b8', fontSize: '1.2rem', marginBottom: '3rem' }}>Experience how simple your billing can be.</p>
          <button className="btn btn-primary btn-lg" onClick={() => setStep('tour1')}>
            🚀 Start Guided Demo
          </button>
          <button onClick={onExit} style={{ marginTop: '2rem', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>Exit Demo</button>
        </div>
      )}

      {step !== 'start' && step !== 'bill' && (
        <div className="pos-grid">
          <div style={{ padding: '2rem', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: '2rem' }}>Aaj ka Menu</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
              {menuItems.map(item => (
                <div key={item.id} className="pos-item-btn" onClick={() => addToCart(item)}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{item.name}</div>
                  <div style={{ color: 'var(--primary)', fontWeight: 800, marginTop: '0.5rem' }}>₹{item.price}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="pos-cart">
            <h3>Current Order</h3>
            <div style={{ flex: 1, overflowY: 'auto', marginTop: '1.5rem' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #e2e8f0' }}>
                  <span>{item.name} x {item.qty}</span>
                  <span style={{ fontWeight: 700 }}>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>
                <span>Total:</span>
                <span>₹{total}</span>
              </div>
              <button className="btn btn-success" style={{ width: '100%', padding: '1.5rem' }} onClick={() => setStep('bill')} disabled={cart.length === 0}>
                🟢 Generate Bill
              </button>
              <button onClick={onExit} className="btn" style={{ width: '100%', marginTop: '1rem', border: '1px solid #e2e8f0' }}>Exit Demo</button>
            </div>
          </div>
        </div>
      )}

      {step === 'bill' && (
        <div style={{ height: '100%', background: '#f1f5f9', padding: '2rem', overflowY: 'auto', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--success)', marginBottom: '2rem' }}>Bill successfully generated!</h2>
          <div style={{ background: 'white', maxWidth: '380px', margin: '0 auto', padding: '2rem', boxShadow: 'var(--shadow)', textAlign: 'left', fontFamily: 'monospace' }}>
            <h2 style={{ textAlign: 'center', borderBottom: '1px dashed #000', paddingBottom: '1rem' }}>DEMO CAFE</h2>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>{item.name} x {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}
            <div style={{ borderTop: '2px solid #000', marginTop: '1rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
              <span>TOTAL:</span>
              <span>₹{total}</span>
            </div>
          </div>
          <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={onExit}>🏆 Finish Demo</button>
            <button className="btn btn-primary" style={{ background: 'var(--bg-dark)' }} onClick={() => { setCart([]); setStep('tour2'); }}>🔁 New Order</button>
          </div>
        </div>
      )}

      {/* Tour Overlays */}
      {step === 'tour1' && (
        <div className="tour-overlay">
          <div className="tour-hint">
            <h3>1. Order Start Karein</h3>
            <p>Dashboard ready hai. Ab menu se koi item chuniye.</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }} onClick={() => setStep('tour2')}>Theek Hai</button>
          </div>
        </div>
      )}

      {notification && (
        <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'var(--bg-dark)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', zIndex: 3000, animation: 'fadeIn 0.3s' }}>
          {notification}
        </div>
      )}
    </div>
  )
}

export default DemoPOS
