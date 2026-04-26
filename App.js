const { useState, useEffect, useRef } = React;

const App = () => {
    const [step, setStep] = useState('start'); // start, tour1, tour2, tour3, bill
    const [cart, setCart] = useState([]);
    const [notification, setNotification] = useState(null);

    const menuItems = [
        { id: 1, name: 'Special Chai ☕', price: 10, category: 'Hot' },
        { id: 2, name: 'Filter Coffee ☕', price: 20, category: 'Hot' },
        { id: 3, name: 'Aloo Patty 🥐', price: 15, category: 'Snacks' },
        { id: 4, name: 'Cheese Burger 🍔', price: 45, category: 'Fast Food' },
        { id: 5, name: 'Veg Pizza 🍕', price: 99, category: 'Fast Food' },
        { id: 6, name: 'Cold Drink 🥤', price: 20, category: 'Cold' },
    ];

    const showNotification = (msg) => {
        setNotification(msg);
        setTimeout(() => setNotification(null), 3000);
    };

    const playBeep = () => {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
            gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
            oscillator.start();
            oscillator.stop(audioCtx.currentTime + 0.1);
        } catch (e) { console.log('Audio blocked'); }
    };

    const addToCart = (item) => {
        const existing = cart.find(i => i.id === item.id);
        if (existing) {
            setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
        } else {
            setCart([...cart, { ...item, qty: 1 }]);
        }
        playBeep();
        showNotification(`Order: ${item.name} added!`);
        if (step === 'tour2') setStep('tour3');
    };

    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    const renderTour = () => {
        if (step === 'tour1') {
            return (
                <div className="tour-overlay">
                    <div className="tour-hint" style={{ top: '10%' }}>
                        <h3 className="text-hindi">1. Yahan se Order Shuru Karein</h3>
                        <p>Dashboard me "New Order" button par click karein.</p>
                        <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => setStep('tour2')}>Theek Hai, Aage Chalein</button>
                    </div>
                </div>
            );
        }
        if (step === 'tour2') {
            return (
                <div style={{ position: 'absolute', top: '150px', left: '20px', z-index: 110 }}>
                    <div className="tour-hint">
                        <h3 className="text-hindi">2. Item Select Karein</h3>
                        <p>Menu se koi bhi item (jaise Chai) select karein.</p>
                    </div>
                </div>
            );
        }
        if (step === 'tour3' && cart.length > 0) {
            return (
                <div style={{ position: 'absolute', bottom: '100px', right: '50px', z-index: 110 }}>
                    <div className="tour-hint">
                        <h3 className="text-hindi">3. Bill Banayein</h3>
                        <p>Ab "Generate Bill" button par click karein.</p>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div style={{ height: '100%', position: 'relative', background: step === 'start' ? 'var(--bg-dark)' : 'white', overflow: 'hidden' }}>
            
            {/* Start Screen */}
            {step === 'start' && (
                <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', padding: '4rem', textAlign: 'center', color: 'white' }}>
                    <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem' }}>Demo Cafe <span style={{ color: 'var(--primary)' }}>POS</span></h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem', marginBottom: '3rem' }}>Experience how simple your billing can be.</p>
                    <button className="btn btn-primary btn-lg" onClick={() => setStep('tour1')}>
                        🚀 Try Demo Instantly
                    </button>
                    <p style={{ marginTop: '2rem', opacity: 0.6 }}>Software Nahi, Complete Business System</p>
                </div>
            )}

            {/* Main App UI */}
            {step !== 'start' && step !== 'bill' && (
                <div className="pos-grid">
                    {/* Items Section */}
                    <div style={{ padding: '2rem', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <h2 className="text-hindi">Aaj ka Menu</h2>
                            <div style={{ background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.8rem' }}>Session: Demo Cafe</div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
                            {menuItems.map(item => (
                                <div key={item.id} className="pos-item-btn" onClick={() => addToCart(item)}>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{item.name}</div>
                                    <div style={{ color: 'var(--primary)', fontWeight: 800, marginTop: '0.5rem' }}>₹{item.price}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cart Section */}
                    <div className="pos-cart">
                        <h3 className="text-hindi" style={{ marginBottom: '1.5rem' }}>Current Order</h3>
                        <div style={{ flex: 1, overflowY: 'auto' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #e2e8f0' }}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{item.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>₹{item.price} x {item.qty}</div>
                                    </div>
                                    <div style={{ fontWeight: 700 }}>₹{item.price * item.qty}</div>
                                </div>
                            ))}
                        </div>
                        <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>
                                <span>Total:</span>
                                <span style={{ color: 'var(--primary)' }}>₹{total}</span>
                            </div>
                            <button 
                                className="btn btn-success" 
                                style={{ width: '100%', padding: '1.5rem' }} 
                                onClick={() => { playBeep(); setStep('bill'); }}
                                disabled={cart.length === 0}
                            >
                                🟢 Generate Bill (Bill Banayein)
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Bill / Receipt Screen */}
            {step === 'bill' && (
                <div style={{ height: '100%', background: '#f1f5f9', padding: '2rem', overflowY: 'auto', textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                    <h2 className="text-hindi" style={{ color: 'var(--success)', marginBottom: '1.5rem' }}>Bill successfully generate ho gaya!</h2>
                    
                    <div style={{ background: 'white', maxWidth: '380px', margin: '0 auto', padding: '2rem', boxShadow: 'var(--shadow)', textAlign: 'left', fontFamily: 'monospace' }}>
                        <div style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: '1px dashed #000', paddingBottom: '1rem' }}>
                            <h2 style={{ margin: 0 }}>DEMO CAFE</h2>
                            <p>Satna, Madhya Pradesh</p>
                            <p style={{ fontSize: '0.8rem' }}>GSTIN: 23AAAAA0000A1Z5</p>
                        </div>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span>{item.name} x {item.qty}</span>
                                <span>₹{item.price * item.qty}</span>
                            </div>
                        ))}
                        <div style={{ borderTop: '2px solid #000', marginTop: '1rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.2rem' }}>
                            <span>TOTAL:</span>
                            <span>₹{total}</span>
                        </div>
                        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.8rem' }}>
                            <p>Customer Name: Cash</p>
                            <p>{new Date().toLocaleString()}</p>
                            <p style={{ marginTop: '1rem' }}>*** Thank You! ***</p>
                        </div>
                    </div>

                    <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button className="btn btn-primary" onClick={() => { setCart([]); setStep('start'); }}>🏆 Finish Demo</button>
                        <button className="btn btn-primary" style={{ background: 'var(--bg-dark)' }} onClick={() => { setCart([]); setStep('tour2'); }}>🔁 New Order</button>
                    </div>

                    <div style={{ marginTop: '4rem', padding: '2rem', background: 'var(--white)', borderRadius: '16px', maxWidth: '600px', margin: '4rem auto 0' }}>
                        <h3 className="text-hindi" style={{ marginBottom: '1rem' }}>Kaisa Laga?</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Aise hi simple system hum aapke business ke liye setup kar sakte hain.</p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="tel:+910000000000" className="btn btn-primary">📞 Call Support</a>
                            <a href="https://wa.me/910000000000" className="btn btn-success">💬 WhatsApp Karein</a>
                        </div>
                    </div>
                </div>
            )}

            {/* Notification Toast */}
            {notification && (
                <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'var(--bg-dark)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '8px', zIndex: 1000, animation: 'fadeIn 0.3s' }}>
                    {notification}
                </div>
            )}

            {/* Guided Tour Overlays */}
            {renderTour()}

            <style>{`
                @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
                .text-hindi { font-family: 'Outfit', sans-serif; }
            `}</style>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('demo-root'));
root.render(<App />);
