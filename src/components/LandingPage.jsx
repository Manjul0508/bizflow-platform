import React, { useEffect, useRef } from 'react'
import { 
  Phone, CheckCircle, MessageCircle, Play, Zap, Box, PieChart, 
  Smartphone, BarChart3, Users, Store, Coffee, Target, ShoppingBag, 
  Clock, ShieldCheck, HeartHandshake, MousePointer2, XCircle, ChevronRight,
  GraduationCap, Dumbbell
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

const LandingPage = ({ onStartDemo }) => {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    // Mouse Parallax Effect
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const xPos = (clientX / window.innerWidth - 0.5) * 20
      const yPos = (clientY / window.innerHeight - 0.5) * 20
      
      gsap.to('.parallax-target', {
        rotateY: xPos,
        rotateX: -yPos,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: 'auto'
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    let renderer;
    try {
      if (canvasRef.current && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
        renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true })
        renderer.setSize(window.innerWidth, window.innerHeight)
        
        const geometry = new THREE.BufferGeometry()
        const vertices = []
        for (let i = 0; i < 3000; i++) {
          vertices.push(THREE.MathUtils.randFloatSpread(2000))
          vertices.push(THREE.MathUtils.randFloatSpread(2000))
          vertices.push(THREE.MathUtils.randFloatSpread(2000))
        }
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
        const material = new THREE.PointsMaterial({ color: 0x2563eb, size: 2, transparent: true, opacity: 0.25 })
        const points = new THREE.Points(geometry, material)
        scene.add(points)
        camera.position.z = 1000

        const animate = () => {
          requestAnimationFrame(animate)
          points.rotation.y += 0.0001
          points.rotation.x += 0.00005
          renderer.render(scene, camera)
        }
        animate()

        const handleResize = () => {
          camera.aspect = window.innerWidth / window.innerHeight
          camera.updateProjectionMatrix()
          renderer.setSize(window.innerWidth, window.innerHeight)
        }
        window.addEventListener('resize', handleResize)
        return () => {
          window.removeEventListener('resize', handleResize)
          if (renderer) renderer.dispose()
        }
      }
    } catch (e) { console.error(e) }
  }, [])

  useEffect(() => {
    try {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.reveal').forEach((el) => {
          gsap.fromTo(el, 
            { opacity: 0, y: 100, rotateX: 20, transformPerspective: 1000 },
            {
              opacity: 1, y: 0, rotateX: 0,
              duration: 1.5,
              ease: "power4.out",
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                toggleActions: 'play none none none',
              },
            }
          )
        })
      }, containerRef)
      return () => ctx.revert()
    } catch (e) { console.error(e) }
  }, [])

  const features = [
    { icon: <Zap size={32} />, title: "Ultra-Fast Billing", desc: "Generate invoices in 2 clicks. Reduce checkout time by 50%.", color: "#2563eb" },
    { icon: <Box size={32} />, title: "Inventory Control", desc: "Real-time stock tracking with low-stock alerts and history.", color: "#10b981" },
    { icon: <Users size={32} />, title: "Customer Loyalty", desc: "Maintain digital ledgers (Udhaar) and customer visit history.", color: "#f59e0b" },
    { icon: <BarChart3 size={32} />, title: "Advanced Analytics", desc: "Daily sales, profit reports, and top-selling items on your dashboard.", color: "#ef4444" },
    { icon: <Smartphone size={32} />, title: "Cloud Sync", desc: "Access your business data from any phone, tablet, or PC.", color: "#7c3aed" },
    { icon: <ShieldCheck size={32} />, title: "Encrypted Security", desc: "Bank-grade encryption to keep your financial records 100% safe.", color: "#06b6d4" },
  ]

  const industries = [
    { img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop", title: "Cafes & Restaurants", icon: <Coffee />, color: "#2563eb" },
    { img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop", title: "Coaching Institutes", icon: <GraduationCap />, color: "#7000ff" },
    { img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop", title: "Retail & General Stores", icon: <ShoppingBag />, color: "#10b981" },
    { img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop", title: "Salons & Parlours", icon: <Store />, color: "#ff00c8" },
    { img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", title: "Gyms & Fitness Centers", icon: <Dumbbell />, color: "#f59e0b" },
  ]

  return (
    <div ref={containerRef} style={{ background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>
      <canvas id="bg-canvas" ref={canvasRef}></canvas>
      
      {/* 3D Background Elements */}
      <div style={{ position: 'absolute', top: '5%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)', zIndex: 0, pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'linear-gradient(rgba(37,99,235,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.03) 1px, transparent 1px)', backgroundSize: '100px 100px', pointerEvents: 'none', zIndex: 0 }}></div>

      {/* Navigation */}
      <nav style={{ padding: '1.2rem 0', position: 'sticky', top: 0, zIndex: 1000, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-1.5px', color: '#0f172a' }}>
            BIZ<span className="text-gradient">FLOW</span>
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <a href="#features" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600, fontSize: '0.9rem' }}>Features</a>
            <a href="#demo" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600, fontSize: '0.9rem' }}>Live Demo</a>
            <a href="#contact" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600, fontSize: '0.9rem' }}>Contact</a>
            <button onClick={onStartDemo} className="btn btn-primary" style={{ padding: '0.7rem 1.8rem', fontSize: '0.9rem', borderRadius: '50px' }}>Start Free Demo</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '8rem 0 6rem', overflow: 'hidden' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '5rem', alignItems: 'center' }}>
            <div className="reveal">
              <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, fontWeight: 800, color: '#0f172a', marginBottom: '2rem' }}>
                Transform Your Business with <span className="text-gradient">Smart Digitization</span>
              </h1>
              <p style={{ fontSize: '1.4rem', color: '#475569', marginBottom: '3.5rem', lineHeight: 1.6, maxWidth: '600px' }}>
                Manage your billing, inventory, and customer records effortlessly with a single, intuitive system designed for growth.
              </p>
              <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
                <button onClick={onStartDemo} className="btn btn-primary btn-lg" style={{ borderRadius: '50px', boxShadow: '0 20px 40px rgba(37, 99, 235, 0.2)' }}>
                   Live Product Demo <MousePointer2 size={20} />
                </button>
                <a href="#contact" className="btn" style={{ borderRadius: '50px', border: '2px solid #e2e8f0', background: 'white' }}>
                   Book Free Setup
                </a>
              </div>
              <div style={{ marginTop: '4rem', display: 'flex', gap: '2rem', alignItems: 'center', color: '#64748b', fontWeight: 600 }}>
                 <span>24/7 Priority Support</span>
                 <span style={{ opacity: 0.3 }}>|</span>
                 <span>Enterprise-Grade Security</span>
              </div>
            </div>
            <div className="reveal parallax-target" style={{ position: 'relative', transformStyle: 'preserve-3d' }}>
               <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '120%', height: '120%', background: 'radial-gradient(circle, rgba(37,99,235,0.3) 0%, transparent 70%)', zIndex: -1 }}></div>
               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(rgba(37,99,235,0.1) 1px, transparent 1px)', backgroundSize: '100% 4px', zIndex: 1, pointerEvents: 'none', borderRadius: '32px' }}></div>
               <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" alt="Smart Business Dashboard" style={{ width: '100%', minHeight: '400px', objectFit: 'cover', borderRadius: '32px', boxShadow: '0 50px 100px -20px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', transform: 'translateZ(50px)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '0 0 6rem', perspective: '1000px' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', fontWeight: 800 }}>Global Business Impact</h2>
          <div className="reveal parallax-target" style={{ background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '32px', padding: '4rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', color: 'white', textAlign: 'center', transformStyle: 'preserve-3d' }}>
            <div style={{ transform: 'translateZ(30px)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--primary)' }}>500+</div>
              <div style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Active Clients</div>
            </div>
            <div style={{ transform: 'translateZ(30px)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#10b981' }}>1M+</div>
              <div style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Invoices Processed</div>
            </div>
            <div style={{ transform: 'translateZ(30px)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#f59e0b' }}>100%</div>
              <div style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Uptime Guarantee</div>
            </div>
            <div style={{ transform: 'translateZ(30px)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#ef4444' }}>24/7</div>
              <div style={{ color: '#94a3b8', marginTop: '0.5rem' }}>Expert Assistance</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" style={{ padding: '8rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Comprehensive Business Features</h2>
            <p style={{ color: '#64748b', fontSize: '1.2rem' }}>Everything you need to automate your operations and scale faster.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
            {features.map((f, i) => (
              <div key={i} className="card reveal parallax-target" style={{ padding: '3rem', border: 'none', background: 'white', boxShadow: '0 15px 40px rgba(0,0,0,0.03)', transformStyle: 'preserve-3d' }}>
                <div style={{ width: '70px', height: '70px', borderRadius: '20px', background: `${f.color}15`, color: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', transform: 'translateZ(30px)' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.2rem', color: '#0f172a', transform: 'translateZ(20px)' }}>{f.title}</h3>
                <p style={{ color: '#64748b', lineHeight: 1.7, transform: 'translateZ(10px)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section style={{ padding: '8rem 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', fontWeight: 800, textAlign: 'center', marginBottom: '5rem' }}>Built for Every Industry</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1.2rem' }}>
            {industries.map((ind, i) => (
              <div key={i} className="reveal" style={{ borderRadius: '20px', overflow: 'hidden', position: 'relative', cursor: 'pointer', height: '350px', border: `1px solid ${ind.color}20` }}>
                <img src={ind.img} alt={ind.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '1.2rem', background: `linear-gradient(transparent, ${ind.color}CC)`, color: 'white' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                     <div style={{ color: 'white' }}>{ind.icon}</div>
                     <h3 style={{ color: 'white', margin: 0, fontSize: '1rem' }}>{ind.title}</h3>
                   </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Problem & Solution */}
      <section style={{ padding: '8rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div className="reveal card" style={{ background: '#fff1f2', borderColor: '#fecdd3' }}>
              <h2 style={{ color: '#e11d48', marginBottom: '2rem' }}>Tired of Manual Management?</h2>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {["Inaccurate manual billing errors", "Unclear credit (Udhaar) records", "No real-time inventory tracking", "Complex daily profit calculations", "Fragmented customer data"].map(p => (
                  <div key={p} style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: '#be123c', fontWeight: 600 }}>
                    <XCircle size={20} /> <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal card" style={{ background: '#f0fdf4', borderColor: '#dcfce7' }}>
              <h2 style={{ color: '#16a34a', marginBottom: '2rem' }}>The Modern Digital Solution</h2>
              <p style={{ fontSize: '1.2rem', color: '#15803d', marginBottom: '2rem' }}>Fast billing + Live reports + Total Control</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'white', padding: '1.5rem', borderRadius: '16px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                <Smartphone size={32} color="#16a34a" />
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Manage everything from your smartphone</span>
              </div>
              <button onClick={onStartDemo} className="btn btn-success" style={{ marginTop: '2.5rem', width: '100%', borderRadius: '50px' }}>Try Free Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Reliability Section */}
      <section style={{ padding: '8rem 0', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '6rem', alignItems: 'center' }}>
            <div className="reveal">
              <h2 style={{ color: 'white', fontSize: '3rem', fontWeight: 800, marginBottom: '2.5rem' }}>Reliability & Global Support</h2>
              <p style={{ color: '#94a3b8', fontSize: '1.3rem', lineHeight: 1.8 }}>
                We don't just provide software; we provide a partnership. Our team handles your setup, migration, and 24/7 technical needs so you can focus on running your business.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '3rem' }}>
                 <div>
                    <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>On-Site Training</h4>
                    <p style={{ color: '#64748b' }}>We train your staff to ensure zero friction.</p>
                 </div>
                 <div>
                    <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Data Migration</h4>
                    <p style={{ color: '#64748b' }}>Seamlessly move your old records to BizFlow.</p>
                 </div>
              </div>
            </div>
            <div className="reveal card" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <ShieldCheck size={64} color="var(--primary)" style={{ marginBottom: '2rem' }} />
              <h3 style={{ color: 'white' }}>100% Data Integrity</h3>
              <p style={{ color: '#94a3b8', marginTop: '1rem' }}>Your data is encrypted and backed up across multiple global servers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={{ padding: '8rem 0', background: '#f8fafc' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Simple, Scalable Pricing</h2>
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: '1.2rem', marginBottom: '5rem' }}>Choose the plan that fits your business needs.</p>
          <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div className="card reveal" style={{ width: '380px', textAlign: 'center', border: '2px solid var(--primary)', background: 'white' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Startup Plan</h3>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>₹999</div>
              <p style={{ color: '#64748b' }}>One-time Setup</p>
              <div style={{ margin: '2.5rem 0', borderTop: '1px solid #e2e8f0', paddingTop: '2.5rem', textAlign: 'left' }}>
                <p style={{ marginBottom: '1rem' }}>✔️ Personal Remote/On-site Setup</p>
                <p style={{ marginBottom: '1rem' }}>✔️ Initial Data Import</p>
                <p style={{ marginBottom: '1rem' }}>✔️ Basic Staff Training</p>
                <p style={{ marginBottom: '1rem' }}>✔️ 24/7 WhatsApp Support</p>
              </div>
              <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>Choose Plan & Contact</a>
            </div>
            <div className="card reveal" style={{ width: '380px', textAlign: 'center', background: 'white' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Professional Plan</h3>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>₹299</div>
              <p style={{ color: '#64748b' }}>Monthly Subscription</p>
              <div style={{ margin: '2.5rem 0', borderTop: '1px solid #e2e8f0', paddingTop: '2.5rem', textAlign: 'left' }}>
                <p style={{ marginBottom: '1rem' }}>✔️ Unlimited Invoices & Products</p>
                <p style={{ marginBottom: '1rem' }}>✔️ Advanced Profit Analytics</p>
                <p style={{ marginBottom: '1rem' }}>✔️ Multi-Device Synchronization</p>
                <p style={{ marginBottom: '1rem' }}>✔️ Custom Branding for Bills</p>
              </div>
              <a href="#contact" className="btn btn-primary" style={{ width: '100%', background: '#0f172a' }}>Choose Plan & Contact</a>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '4rem', color: '#64748b', fontStyle: 'italic' }}>Need a custom solution for enterprise? We build it for you.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '8rem 0', background: 'white' }}>
        <div className="container">
           <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Get in Touch</h2>
              <p style={{ color: '#64748b', fontSize: '1.2rem', marginBottom: '5rem' }}>Contact Manjul Shrivastava for a personalized consultation.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                 <div className="card reveal" style={{ padding: '3.5rem 2rem' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                      <Phone color="var(--primary)" size={32} />
                    </div>
                    <h3 style={{ marginBottom: '1rem' }}>Direct Call</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>+91 9343845884</p>
                    <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Available 9 AM - 9 PM</p>
                 </div>
                 <div className="card reveal" style={{ padding: '3.5rem 2rem' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                      <MessageCircle color="#10b981" size={32} />
                    </div>
                    <h3 style={{ marginBottom: '1rem' }}>WhatsApp</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>+91 9343845884</p>
                    <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Instant Response</p>
                 </div>
                 <div className="card reveal" style={{ padding: '3.5rem 2rem' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                      <Users color="#f59e0b" size={32} />
                    </div>
                    <h3 style={{ marginBottom: '1rem' }}>Consultant</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Manjul Shrivastava</p>
                    <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Lead Platform Strategist</p>
                 </div>
              </div>
              <div style={{ marginTop: '5rem' }}>
                <a href="https://wa.me/919343845884" className="btn btn-success btn-lg" style={{ borderRadius: '50px', padding: '1.5rem 4rem' }}>Message Manjul on WhatsApp</a>
              </div>
           </div>
        </div>
      </section>

      <footer style={{ padding: '5rem 0', background: '#0f172a', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-2px', marginBottom: '2rem' }}>
            BIZ<span style={{ color: 'var(--primary)' }}>FLOW</span>
          </div>
          <p style={{ color: '#64748b', marginBottom: '3rem' }}>Empowering businesses with smart automation. Scalable, Secure, Simple.</p>
          <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: 600 }}>Privacy Policy</a>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: 600 }}>Terms of Service</a>
            <a href="#contact" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: 600 }}>Contact</a>
          </div>
          <p style={{ color: '#334155', fontSize: '0.8rem' }}>© 2026 BizFlow Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
