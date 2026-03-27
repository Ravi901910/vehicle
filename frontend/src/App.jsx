import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { 
  Car, User, LogOut, Search, Calendar, 
  CreditCard, CheckCircle, Sliders, ArrowRight, Zap, 
  Shield, Clock, Fuel, Gauge, Award, Heart, Star, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api, { getVehicles, login as apiLogin, signup as apiSignup, createBooking, getMyBookings } from './api';
import './index.css';

// --- Components ---

const Navbar = ({ user, handleLogout }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px', transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(2, 6, 23, 0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none'
    }}>
      <div className="logo">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'white' }}>
          <div style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)', padding: '8px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(56, 189, 248, 0.4)' }}>
            <Car size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-1px' }}>V-RENT</span>
        </Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        <Link to="/vehicles" style={{ color: 'white', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem' }}>Collection</Link>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'white' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={18} color="#38bdf8" />
              </div>
              <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.fullname.split(' ')[0]}</span>
            </Link>
            <button onClick={handleLogout} className="btn-luxury" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn-luxury">Client Access <ArrowRight size={18} /></Link>
        )}
      </div>
    </nav>
  );
};

const Landing = () => (
  <div style={{ paddingTop: '80px' }}>
    {/* Hero Section */}
    <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', padding: '0 80px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '800px', zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '8px 16px', borderRadius: '30px', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', marginBottom: '30px' }}>
            <Zap size={14} color="#38bdf8" />
            <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', color: '#38bdf8' }}>Now Available: The 2024 Electric Fleet</span>
          </div>
          <h1 style={{ fontSize: '5.5rem', fontWeight: '900', lineHeight: '1', margin: '0 0 30px', letterSpacing: '-3px' }}>
            Experience <span className="text-gradient-luxury">Luxury</span> <br /> Without Limits.
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.25rem', marginBottom: '50px', maxWidth: '600px', lineHeight: '1.6' }}>
            Gain exclusive access to a world-class fleet of supercars, luxury SUVs, and cutting-edge electric vehicles. 
            Tailored journeys for the discerning traveler.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/vehicles" className="btn-luxury" style={{ fontSize: '1.1rem', padding: '18px 45px' }}>Explore Collection</Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'white', cursor: 'pointer' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.03)' }}>
                <Clock size={20} color="#38bdf8" />
              </div>
              <span style={{ fontWeight: '600' }}>Instant Response</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Visual background element */}
      <div style={{ position: 'absolute', right: '-15%', top: '10%', width: '70%', height: '80%', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />
    </section>

    {/* Trusted By / Stats Section */}
    <section style={{ padding: '60px 80px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', borderY: '1px solid rgba(255,255,255,0.05)' }}>
      {[
        { val: '25+', label: 'Elite Vehicles' },
        { val: '1500+', label: 'Happy Clients' },
        { val: '0', label: 'Security Deposit' },
        { val: '24/7', label: 'Concierge Care' }
      ].map((s, i) => (
        <div key={i} style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '5px' }}>{s.val}</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>{s.label}</p>
        </div>
      ))}
    </section>

    {/* Featured Categories */}
    <section style={{ padding: '120px 80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '20px' }}>Chosen by <span className="text-gradient-luxury">Connoisseurs</span></h2>
        <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Only the most exceptional performance and luxury machines.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
        {[
          { icon: <Zap size={32} color="#38bdf8" />, title: 'Electric Power', desc: 'Experience the silent surge of modern performance with our curated EV fleet.' },
          { icon: <Shield size={32} color="#818cf8" />, title: 'Premium Security', desc: 'Every rental includes comprehensive Tier-1 security and 24/7 roadside assistance.' },
          { icon: <Award size={32} color="#f472b6" />, title: 'Signature Quality', desc: 'Our vehicles undergo a detailed 120-point inspection before every single handover.' }
        ].map((f, i) => (
          <div key={i} className="luxury-glass" style={{ padding: '50px', textAlign: 'center' }}>
            <div style={{ marginBottom: '30px', display: 'inline-flex', padding: '20px', borderRadius: '24px', background: 'rgba(255,255,255,0.03)' }}>{f.icon}</div>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '15px', fontWeight: '800' }}>{f.title}</h3>
            <p style={{ color: '#64748b', lineHeight: '1.7', fontSize: '1.05rem' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: '', fuel: '', search: '' });

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.type) params.append('type', filters.type);
    if (filters.fuel) params.append('fuel', filters.fuel);
    
    api.get(`/vehicles?${params.toString()}`).then(res => {
      setVehicles(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [filters.type, filters.fuel]);

  const filtered = vehicles.filter(v => 
    `${v.make} ${v.model}`.toLowerCase().includes(filters.search.toLowerCase())
  );

  return (
    <div style={{ padding: '140px 80px 80px', display: 'flex', gap: '60px', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside className="luxury-glass sidebar-filter" style={{ minWidth: '300px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <Sliders size={20} color="#38bdf8" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>Refine View</h3>
        </div>

        <div className="filter-group">
          <label className="filter-label">Quick Search</label>
          <div style={{ position: 'relative' }}>
            <Search size={16} color="#64748b" style={{ position: 'absolute', left: '16px', top: '16px' }} />
            <input 
              type="text" 
              placeholder="Search make or model..." 
              className="luxury-glass"
              style={{ width: '100%', padding: '14px 14px 14px 45px', color: 'white', borderRadius: '14px' }}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Vehicle Type</label>
          {['', 'Luxury', 'SUV', 'Sedan', 'Bike'].map(t => (
            <div 
              key={t} 
              className={`filter-option ${filters.type === t ? 'active' : ''}`}
              onClick={() => setFilters({...filters, type: t})}
            >
              {t || 'All Vehicles'}
            </div>
          ))}
        </div>

        <div className="filter-group">
          <label className="filter-label">Energy Source</label>
          {['', 'Electric', 'Gas', 'Hybrid'].map(f => (
            <div 
              key={f} 
              className={`filter-option ${filters.fuel === f ? 'active' : ''}`}
              onClick={() => setFilters({...filters, fuel: f})}
            >
              {f || 'All Power Types'}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Grid */}
      <main style={{ flex: 1 }}>
        <div style={{ marginBottom: '50px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h2 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '10px' }}>The <span className="text-gradient-luxury">Fleet</span></h2>
            <p style={{ color: '#64748b', fontWeight: '600' }}>Curated selection of {filtered.length} exceptional machines.</p>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '40px' }}>
            {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton" style={{ height: '420px', borderRadius: '32px' }}></div>)}
          </div>
        ) : (
          <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '40px' }}>
            <AnimatePresence>
              {filtered.map(v => (
                <motion.div 
                  key={v.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="luxury-glass" style={{ overflow: 'hidden', padding: '0' }}
                >
                  <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                    <img src={v.image_url} alt={v.model} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                      onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} 
                      onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} 
                    />
                    <div style={{ position: 'absolute', top: '20px', left: '20px', background: 'rgba(2, 6, 23, 0.6)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: '800' }}>{v.year}</span>
                    </div>
                  </div>
                  <div style={{ padding: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{v.make} <span style={{ color: '#38bdf8' }}>{v.model}</span></h3>
                      <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><Heart size={20} /></button>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}><Fuel size={14} /> {v.fuel_type}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}><Gauge size={14} /> {v.transmission}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}><User size={14} /> {v.seats} Seats</div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '25px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                      <div>
                        <span style={{ fontSize: '1.5rem', fontWeight: '900', color: '#f472b6' }}>${v.price_per_day}</span>
                        <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}> / day</span>
                      </div>
                      <Link to={`/book/${v.id}`} className="btn-luxury" style={{ padding: '12px 24px' }}>Reserve <ChevronRight size={18} /></Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
};

const AuthPage = ({ mode, setUser }) => {
  const [formData, setFormData] = useState({ email: '', password: '', fullname: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'signup') await apiSignup({ ...formData, role: 'customer' });
      const data = await apiLogin(formData.email, formData.password);
      localStorage.setItem('token', data.access_token);
      const userRes = await api.get('/users/me');
      setUser(userRes.data);
      navigate('/dashboard');
    } catch (err) {
      alert("Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="luxury-glass" style={{ width: '480px', padding: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '10px' }}>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={{ color: '#64748b' }}>{mode === 'login' ? 'Sign in to access your luxury fleet' : 'Join our exclusive driving collective'}</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {mode === 'signup' && (
            <input type="text" placeholder="Full Name" className="luxury-glass" style={{ width: '100%', padding: '18px', color: 'white' }} onChange={e => setFormData({...formData, fullname: e.target.value})} required />
          )}
          <input type="email" placeholder="Email Address" className="luxury-glass" style={{ width: '100%', padding: '18px', color: 'white' }} onChange={e => setFormData({...formData, email: e.target.value})} required />
          <input type="password" placeholder="Password" className="luxury-glass" style={{ width: '100%', padding: '18px', color: 'white' }} onChange={e => setFormData({...formData, password: e.target.value})} required />
          <button type="submit" className="btn-luxury" style={{ justifyContent: 'center', padding: '18px' }} disabled={loading}>
            {loading ? 'Processing...' : (mode === 'login' ? 'Enter Garage' : 'Apply for Access')}
          </button>
        </form>
        <p style={{ marginTop: '30px', textAlign: 'center', color: '#64748b', fontSize: '0.95rem' }}>
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <Link to={mode === 'login' ? '/signup' : '/login'} style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: '700' }}>
            {mode === 'login' ? 'Get Started' : 'Sign In'}
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

const Dashboard = ({ user }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyBookings().then(data => {
      setBookings(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '140px 80px 80px' }}>
      <header style={{ marginBottom: '60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#38bdf8', marginBottom: '10px' }}>
          <Star size={20} fill="#38bdf8" />
          <span style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>V-Elite Member</span>
        </div>
        <h1 style={{ fontSize: '4rem', fontWeight: '900', letterSpacing: '-2px' }}>Welcome, <span className="text-gradient-luxury">{user.fullname}</span></h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '60px' }}>
        <div className="luxury-glass" style={{ padding: '50px' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Calendar size={28} color="#38bdf8" /> Recent Activity
          </h3>
          {loading ? (
             <div className="skeleton" style={{ height: '100px', borderRadius: '24px' }}></div>
          ) : bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <p style={{ color: '#64748b', marginBottom: '30px', fontSize: '1.1rem' }}>No reservation history found.</p>
              <Link to="/vehicles" className="btn-luxury">Reserve a Vehicle</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {bookings.map(b => (
                <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '30px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#38bdf8', marginBottom: '5px' }}>ID: #{b.id}</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: '800' }}>Active Period: {new Date(b.start_date).toLocaleDateString()}</div>
                    <div style={{ color: '#64748b', fontSize: '0.95rem', marginTop: '5px' }}>Total Transaction: ${b.total_price}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ padding: '8px 24px', borderRadius: '30px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', fontWeight: '800', fontSize: '0.85rem' }}>
                      {b.status.toUpperCase()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div className="luxury-glass" style={{ padding: '50px', background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.08), rgba(244, 114, 182, 0.08))' }}>
            <Award size={40} color="#38bdf8" style={{ marginBottom: '25px' }} />
            <h4 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '15px' }}>V-Elite Rewards</h4>
            <p style={{ color: '#64748b', marginBottom: '25px', lineHeight: '1.6' }}>You are 3 rentals away from unlocking complimentary airport valet service.</p>
            <div style={{ height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', marginBottom: '10px' }}>
              <div style={{ width: '40%', height: '100%', background: 'linear-gradient(90deg, #38bdf8, #818cf8)', borderRadius: '5px' }}></div>
            </div>
          </div>
          <div className="luxury-glass" style={{ padding: '50px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <Shield size={40} color="#818cf8" />
              <div>
                <h4 style={{ fontSize: '1.3rem', fontWeight: '800' }}>SafeDrive Active</h4>
                <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Full coverage enabled.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BookingFlow = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [step, setStep] = useState(1);
  const [dates, setDates] = useState({ 
    start: new Date().toISOString().split('T')[0], 
    end: new Date(Date.now() + 86400000).toISOString().split('T')[0] 
  });
  const navigate = useNavigate();

  useEffect(() => {
    getVehicles().then(list => setVehicle(list.find(v => v.id === parseInt(id))));
  }, [id]);

  if (!vehicle) return <div style={{ padding: '200px', textAlign: 'center', fontSize: '1.5rem', fontWeight: '700' }}>Locating your vehicle...</div>;

  const days = Math.ceil((new Date(dates.end) - new Date(dates.start)) / (1000 * 60 * 60 * 24)) || 1;
  const totalPrice = vehicle.price_per_day * days;

  const handleBook = async () => {
    try {
      await createBooking({ vehicle_id: vehicle.id, start_date: new Date(dates.start), end_date: new Date(dates.end) });
      setStep(3);
    } catch (err) {
      alert("Booking failed. Check date availability.");
    }
  };

  return (
    <div style={{ padding: '140px 80px 80px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px' }}>
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '50px', letterSpacing: '-2px' }}>Reserve <span className="text-gradient-luxury">{vehicle.model}</span></h1>
        
        <div className="luxury-glass" style={{ padding: '50px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '60px' }}>
            {['Schedule', 'Checkout', 'Confirmed'].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', position: 'relative', flex: 1 }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: step >= i+1 ? '#38bdf8' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', color: step >= i+1 ? 'black' : 'white', fontWeight: '900', transition: 'all 0.3s' }}>{i+1}</div>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', color: step >= i+1 ? 'white' : '#64748b' }}>{s}</span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <label className="filter-label">Pickup Date</label>
                  <input type="date" value={dates.start} className="luxury-glass" style={{ width: '100%', padding: '18px', color: 'white' }} onChange={e => setDates({...dates, start: e.target.value})} />
                </div>
                <div>
                  <label className="filter-label">Return Date</label>
                  <input type="date" value={dates.end} className="luxury-glass" style={{ width: '100%', padding: '18px', color: 'white' }} onChange={e => setDates({...dates, end: e.target.value})} />
                </div>
              </div>
              <div style={{ padding: '30px', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '24px', border: '1px dashed rgba(56, 189, 248, 0.3)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#64748b', fontWeight: '600' }}>Standard Rate</span>
                  <span style={{ fontWeight: '800' }}>${vehicle.price_per_day} / Day</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <span style={{ color: '#64748b', fontWeight: '600' }}>Total Duration</span>
                  <span style={{ fontWeight: '800' }}>{days} Days</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '20px', borderTop: '1px solid rgba(56, 189, 248, 0.1)' }}>
                  <span style={{ fontSize: '1.4rem', fontWeight: '900' }}>Reservation Total</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: '900', color: '#38bdf8' }}>${totalPrice}</span>
                </div>
              </div>
              <button onClick={() => setStep(2)} className="btn-luxury" style={{ justifyContent: 'center', padding: '20px' }}>Proceed to Verification <ArrowRight size={20} /></button>
            </div>
          )}

          {step === 2 && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ width: '80px', height: '80px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 30px' }}>
                <Shield size={40} color="#38bdf8" />
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: '900', marginBottom: '15px' }}>Member Verification</h3>
              <p style={{ color: '#64748b', marginBottom: '40px', lineHeight: '1.6' }}>Your credit limit has been pre-verified for this transaction of ${totalPrice}. No upfront payment required for Elite members.</p>
              <button onClick={handleBook} className="btn-luxury" style={{ width: '100%', justifyContent: 'center', padding: '20px' }}>Finalize Reservation</button>
            </div>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ width: '100px', height: '100px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 30px' }}>
                <CheckCircle size={60} color="#10b981" />
              </div>
              <h2 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '15px' }}>Confirmed.</h2>
              <p style={{ color: '#64748b', marginBottom: '50px', fontSize: '1.1rem' }}>Your {vehicle.make} is being prepared at our primary hub.</p>
              <Link to="/dashboard" className="btn-luxury" style={{ padding: '18px 40px' }}>View Garage</Link>
            </div>
          )}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <img src={vehicle.image_url} alt={vehicle.model} style={{ width: '100%', height: '450px', objectFit: 'cover', borderRadius: '40px', boxShadow: '0 30px 60px rgba(0,0,0,0.6)' }} />
        <div style={{ marginTop: '50px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
          {[
            { icon: <Fuel size={24} color="#38bdf8" />, label: 'Fuel', val: vehicle.fuel_type },
            { icon: <Gauge size={24} color="#818cf8" />, label: 'Dynamic', val: vehicle.transmission },
            { icon: <User size={24} color="#f472b6" />, label: 'Capacity', val: `${vehicle.seats} Seats` }
          ].map((spec, i) => (
            <div key={i} className="luxury-glass" style={{ padding: '25px', textAlign: 'center' }}>
              <div style={{ marginBottom: '12px' }}>{spec.icon}</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>{spec.label}</div>
              <div style={{ fontWeight: '800', fontSize: '1.1rem' }}>{spec.val}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// --- App Root ---

const App = () => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/users/me').then(res => {
        setUser(res.data);
        setAuthLoading(false);
      }).catch(() => {
        localStorage.removeItem('token');
        setAuthLoading(false);
      });
    } else {
      setAuthLoading(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (authLoading) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: '600' }}>Initializing Premium Access...</div>;

  return (
    <Router>
      <Navbar user={user} handleLogout={handleLogout} />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/login" element={<AuthPage mode="login" setUser={setUser} />} />
          <Route path="/signup" element={<AuthPage mode="signup" setUser={setUser} />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/book/:id" element={user ? <BookingFlow /> : <Navigate to="/login" />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
};

export default App;
