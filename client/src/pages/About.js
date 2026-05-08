import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  const team = [
    { name: 'Shri. Sagar Mahore', role: 'Secretary & Founder', emoji: '👨‍💼' },
    { name: 'Shri. Dilip Deshmukh', role: 'President', emoji: '👨‍💼' },
    { name: 'Shri. Sanjay Shirbhate', role: 'Treasurer', emoji: '👨‍💼' },
    { name: 'Dr. Anil Kavimandan', role: 'Medical Advisor', emoji: '👨‍⚕️' },
    { name: 'Smt. Vidya Mahore', role: 'Education Coordinator', emoji: '👩‍🏫' },
    { name: 'Shri. Subhash Gaopande', role: 'Welfare Officer', emoji: '👨‍💼' },
  ];

  const values = [
    { icon: '🤝', title: 'Seva (Service)', desc: 'Selfless service to those in need, without expectation of return.' },
    { icon: '⚖️', title: 'Nyay (Justice)', desc: 'Working toward equitable access to education and healthcare for all.' },
    { icon: '💛', title: 'Karuna (Compassion)', desc: 'Acting with empathy and kindness toward every individual we serve.' },
    { icon: '🌱', title: 'Vikas (Development)', desc: 'Fostering sustainable development for the communities we work with.' },
  ];

  return (
    <>
      {/* PAGE HERO */}
      <div style={{
        paddingTop: 120, paddingBottom: 64,
        background: 'linear-gradient(135deg, #FDF0E0 0%, #FFF8EE 100%)',
        textAlign: 'center'
      }}>
        <div className="container">
          <span className="section-tag">Who We Are</span>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 12, marginBottom: 20 }}>
            About Our Organisation
          </h1>
          <p style={{ color: 'var(--text-light)', maxWidth: 600, margin: '0 auto', fontSize: '1.05rem' }}>
            A community-driven organisation rooted in the belief that every person deserves
            access to education, healthcare, and a life of dignity.
          </p>
        </div>
      </div>

      {/* MISSION & VISION */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
            <div>
              <span className="section-tag">Our Story</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: 12 }}>
                Founded on the Spirit of Selfless Service
              </h2>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8, marginBottom: 16 }}>
                Mangalmurti Aarogya Va Bahuuddeshiya Seva Samiti was established with a simple but
                powerful vision — to serve the most vulnerable sections of rural Maharashtra with
                compassion, dedication, and accountability.
              </p>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8, marginBottom: 16 }}>
                Operating in Amravati district, we have over the years built trust with villagers
                by delivering meaningful, on-the-ground impact through our three flagship programs:
                free pre-primary education, tricycle distribution for the differently-abled, and
                regular blood donation camps.
              </p>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8 }}>
                We are registered under the Maharashtra Public Trusts Act, 1950 and hold
                a DARPAN ID, making us an officially registered non-governmental organization
                recognized by the Government of India.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { label: 'Year Founded', val: '2010' },
                { label: 'Villages Served', val: '15+' },
                { label: 'Volunteers', val: '100+' },
                { label: 'Lives Impacted', val: '5000+' },
              ].map((s, i) => (
                <div key={i} className="impact-card">
                  <div className="impact-num">{s.val}</div>
                  <div className="impact-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Values</span>
            <h2 className="section-title">What Guides Us</h2>
          </div>
          <div className="cards-grid">
            {values.map((v, i) => (
              <div className="card" key={i}>
                <div className="card-icon">{v.icon}</div>
                <h3 className="card-title">{v.title}</h3>
                <p className="card-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Leadership</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-desc">Dedicated individuals who volunteer their time, skills, and energy for the cause.</p>
          </div>
          <div className="cards-grid">
            {team.map((m, i) => (
              <div className="card" key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>{m.emoji}</div>
                <h3 className="card-title" style={{ fontSize: '1.1rem' }}>{m.name}</h3>
                <p style={{ color: 'var(--saffron-dark)', fontWeight: 600, fontSize: '0.9rem' }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEGAL INFO */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Transparency</span>
            <h2 className="section-title">Legal & Registration Details</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))', gap: 20, maxWidth: 900, margin: '0 auto' }}>
            {[
              { label: 'Registration No.', val: 'F-17648' },
              { label: 'Registration Act', val: 'Maharashtra Public Trusts Act, 1950' },
              /*{ label: '12A Certificate', val: 'Exempt from Income Tax' },*/
              { label: 'Darpan Id', val: 'MH/2026/1053951' },
              { label: 'PAN Number', val: 'AACTM8662Q' },
              { label: 'Operating Since', val: '2010' },
            ].map((d, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 12, padding: '20px 24px', border: '1px solid var(--border)' }}>
                <p style={{ fontSize: 12, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>{d.label}</p>
                <p style={{ fontWeight: 700, color: 'var(--text-dark)' }}>{d.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--saffron)', padding: '56px 0', textAlign: 'center', color: 'white' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', marginBottom: 12 }}>Join Our Mission</h2>
          <p style={{ opacity: 0.9, marginBottom: 28 }}>Volunteer, donate, or spread the word. Every bit of support matters.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/donate')} style={{ padding: '12px 28px', background: 'white', color: 'var(--saffron-dark)', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>Donate Now</button>
            <button onClick={() => navigate('/contact')} style={{ padding: '12px 28px', background: 'transparent', color: 'white', border: '2px solid white', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>Contact Us</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
