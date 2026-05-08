import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalAmount: 0, totalCount: 0 });
  const [tricycleStats, setTricycleStats] = useState({ distributed: 0 });
  const [bloodStats, setBloodStats] = useState({ donated: 0 });

  useEffect(() => {
    axios.get('/api/donations/stats').then(r => setStats(r.data)).catch(() => {});
    axios.get('/api/tricycle/stats').then(r => setTricycleStats(r.data)).catch(() => {});
    axios.get('/api/blood/stats').then(r => setBloodStats(r.data)).catch(() => {});
  }, []);

  const programs = [
    {
      icon: '🏫',
      title: 'Pre-Primary School',
      desc: 'Running an English medium pre-primary school for village children whose families cannot afford quality education. We provide free education, meals, and stationery.',
      link: '/programs',
      color: '#FFF3E0',
      accent: '#E8681A',
    },
    {
      icon: '♿',
      title: 'Tricycle Distribution',
      desc: 'Donating motorised and manual tricycles to disabled and differently-abled individuals in need, restoring their mobility, independence, and dignity.',
      link: '/tricycle',
      color: '#E8F5E9',
      accent: '#2D6A4F',
    },
    {
      icon: '🩸',
      title: 'Blood Donation Camp',
      desc: 'Organising regular blood donation camps to build a voluntary donor base and address critical blood shortages in local hospitals and clinics.',
      link: '/blood-camp',
      color: '#FFEBEE',
      accent: '#C1121F',
    },
  ];

  const impactItems = [
    { num: '800+', label: 'Children Educated' },
    { num: (tricycleStats.distributed || 0) + 35, label: 'Tricycles Donated' },
    { num: `${2400 + (bloodStats.donated || 0)}+`, label: 'Units of Blood Collected' },
    { num: '16+', label: 'Years of Service' },
  ];

  const testimonials = [
    {
      quote: 'My daughter now goes to school every day with a smile. We could never have afforded this on our own. Mangalmurti Aarogya va Bahuuddeshiya Seva Samiti changed our lives.',
      name: 'Nitin Thakare',
      role: 'Parent, Village Shivpur',
    },
    {
      quote: 'The tricycle gave me back my freedom. I can now go to the market, visit relatives, and feel independent again. I am deeply grateful.',
      name: 'Datta Mane',
      role: 'Tricycle Beneficiary',
    },
    {
      quote: 'Mangalmurti Aarogya va Bahuuddeshiya Seva Samiti has been a lifesaver for my son Pratap, who suffers from sickle cell disease. They arranged blood units for him whenever needed — truly a blessing for our family',
      name: 'Ramesh Nagose',
      role: 'Parent, village Virul (Ronghe)',
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🕉️ सेवा परमो धर्मः — Service is the Highest Duty</div>
          <h1>
            Serving the Community<br />
            with <span>Love & Compassion</span>
          </h1>
          <p className="hero-subtitle">मंगलमूर्ती आरोग्य व बहुद्देशीय सेवा समिती</p>
          <p className="hero-desc">
            Empowering village children through education, restoring mobility for the disabled,
            and saving lives through blood donation — because every life deserves dignity.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate('/donate')}>
              ❤️ Donate Now
            </button>
            <Link to="/programs" className="btn-secondary">
              Our Work →
            </Link>
          </div>

          <div className="hero-stats">
            {impactItems.map((item, i) => (
              <div className="hero-stat" key={i}>
                <div className="hero-stat-num">{item.num}</div>
                <div className="hero-stat-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Do</span>
            <h2 className="section-title">Our Programs & Initiatives</h2>
            <p className="section-desc">
              Three pillars of service, united by one mission — a more equitable and compassionate society.
            </p>
          </div>
          <div className="cards-grid">
            {programs.map((p, i) => (
              <div
                key={i}
                className="card"
                style={{ borderTop: `4px solid ${p.accent}`, background: p.color }}
              >
                <div className="card-icon">{p.icon}</div>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-desc">{p.desc}</p>
                <Link to={p.link} className="card-link" style={{ color: p.accent }}>
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Impact</span>
            <h2 className="section-title">Numbers That Tell the Story</h2>
          </div>
          <div className="impact-grid">
            {impactItems.map((item, i) => (
              <div className="impact-card" key={i}>
                <div className="impact-num">{item.num}</div>
                <div className="impact-label">{item.label}</div>
              </div>
            ))}
          </div>
          {stats.totalAmount > 0 && (
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: 4 }}>Total Funds Raised via Online Donations</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', fontWeight: 900, color: 'var(--saffron-dark)' }}>
                ₹{stats.totalAmount.toLocaleString('en-IN')}
              </div>
              <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>from {stats.totalCount} generous donors</div>
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Stories</span>
            <h2 className="section-title">Lives We've Touched</h2>
          </div>
          <div className="cards-grid">
            {testimonials.map((t, i) => (
              <div className="card" key={i} style={{ position: 'relative' }}>
                <div style={{ fontSize: '3rem', color: 'var(--saffron)', lineHeight: 1, marginBottom: 16, opacity: 0.3 }}>"</div>
                <p style={{ color: 'var(--text-mid)', fontStyle: 'italic', lineHeight: 1.7, marginBottom: 20 }}>{t.quote}</p>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                  <p style={{ fontWeight: 700, color: 'var(--text-dark)' }}>{t.name}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-light)' }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA DONATE BANNER */}
      <section style={{
        background: 'linear-gradient(135deg, var(--saffron-dark) 0%, var(--saffron) 100%)',
        padding: '64px 0', textAlign: 'center', color: 'white'
      }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem,3vw,2.4rem)', marginBottom: 16 }}>
            Your Generosity Changes Lives
          </h2>
          <p style={{ opacity: 0.9, maxWidth: 520, margin: '0 auto 32px', fontSize: '1.05rem' }}>
            Even a small contribution funds a child's education, helps a disabled person regain mobility,
            or saves a life through blood donation.
          </p>
          <button
            onClick={() => navigate('/donate')}
            style={{
              padding: '14px 40px', background: 'white', color: 'var(--saffron-dark)',
              border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 700,
              cursor: 'pointer', transition: 'transform 0.2s',
            }}
            onMouseOver={e => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={e => e.target.style.transform = 'translateY(0)'}
          >
            Donate Now ❤️
          </button>
        </div>
      </section>
    </>
  );
};

export default Home;
