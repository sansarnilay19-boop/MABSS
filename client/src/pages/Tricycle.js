import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Tricycle = () => {
  const [form, setForm] = useState({
    applicantName: '', guardianName: '', email: '', phone: '',
    age: '', disability: '', address: '', village: '',
    taluka: '', district: '', incomeProof: false, disabilityProof: false
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ total: 0, distributed: 0 });

  useEffect(() => {
    axios.get('/api/tricycle/stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const handleChange = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError(''); setSuccess('');
    try {
      const { data } = await axios.post('/api/tricycle/apply', form);
      setSuccess(data.message);
      setForm({ applicantName: '', guardianName: '', email: '', phone: '', age: '', disability: '', address: '', village: '', taluka: '', district: '', incomeProof: false, disabilityProof: false });
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <>
      <div style={{ paddingTop: 120, paddingBottom: 48, background: 'linear-gradient(135deg, #E8F5E9, #F1F8F4)', textAlign: 'center' }}>
        <div className="container">
          <span className="section-tag" style={{ background: 'rgba(45,106,79,0.1)', color: '#2D6A4F' }}>Mobility & Dignity</span>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 12, marginBottom: 16 }}>
            Apply for a Tricycle
          </h1>
          <p style={{ color: 'var(--text-light)', maxWidth: 540, margin: '0 auto', fontSize: '1.05rem' }}>
            We provide free tricycles to differently-abled individuals in need. Fill in the form to apply.
          </p>
        </div>
      </div>

      <section style={{ padding: '48px 0', background: '#E8F5E9' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 20, textAlign: 'center' }}>
            {[
              { num: '35+', label: 'Tricycles Donated' },
              { num: (stats.distributed || 0)+35, label: 'Successfully Distributed' },
              { num: '15+', label: 'Villages Reached' },
              { num: '100%', label: 'Completely Free' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 16, padding: '24px 16px' }}>
                <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '2.5rem', fontWeight: 900, color: '#2D6A4F' }}>{s.num}</div>
                <div style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="form-section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 40, maxWidth: 1040, margin: '0 auto', alignItems: 'start' }}>

            <div className="form-card" style={{ maxWidth: '100%' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', marginBottom: 8 }}>Tricycle Application Form</h2>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: 28 }}>
                Please fill in all details accurately. Our team will verify and contact you within 7 working days.
              </p>

              {success && <div className="alert alert-success">{success}</div>}
              {error && <div className="alert alert-error">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Applicant's Full Name *</label>
                    <input name="applicantName" value={form.applicantName} onChange={handleChange} required placeholder="Full name of person needing tricycle" />
                  </div>
                  <div className="form-group">
                    <label>Guardian / Family Name</label>
                    <input name="guardianName" value={form.guardianName} onChange={handleChange} placeholder="Father / Spouse / Guardian name" />
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" />
                  </div>
                  <div className="form-group">
                    <label>Age *</label>
                    <input type="number" name="age" value={form.age} onChange={handleChange} required placeholder="Age in years" min="1" max="100" />
                  </div>
                  <div className="form-group">
                    <label>Village *</label>
                    <input name="village" value={form.village} onChange={handleChange} required placeholder="Village name" />
                  </div>
                  <div className="form-group">
                    <label>Taluka</label>
                    <input name="taluka" value={form.taluka} onChange={handleChange} placeholder="Taluka" />
                  </div>
                  <div className="form-group">
                    <label>District</label>
                    <input name="district" value={form.district} onChange={handleChange} placeholder="District" />
                  </div>
                  <div className="form-group full">
                    <label>Full Address *</label>
                    <textarea name="address" value={form.address} onChange={handleChange} required placeholder="Complete postal address" style={{ minHeight: 80 }} />
                  </div>
                  <div className="form-group full">
                    <label>Nature of Disability *</label>
                    <textarea name="disability" value={form.disability} onChange={handleChange} required placeholder="Describe the disability (e.g. paralysis, limb disability, polio, etc.)" style={{ minHeight: 80 }} />
                  </div>

                  <div className="form-group full">
                    <label style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-mid)', marginBottom: 12, textTransform: 'none', letterSpacing: 0 }}>Documents Available</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {[
                        { name: 'incomeProof', label: 'Income Proof / BPL Card / Ration Card' },
                        { name: 'disabilityProof', label: 'Disability Certificate from Government Doctor' },
                      ].map(d => (
                        <label key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14, color: 'var(--text-mid)', textTransform: 'none', letterSpacing: 0 }}>
                          <input type="checkbox" name={d.name} checked={form[d.name]} onChange={handleChange} style={{ width: 18, height: 18 }} />
                          {d.label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <button type="submit" className="submit-btn" style={{ background: '#2D6A4F' }} disabled={loading}>
                  {loading ? '⏳ Submitting...' : '♿ Submit Application'}
                </button>
                <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-light)', marginTop: 12 }}>
                  Applications are reviewed by our team within 7 working days. Priority is given based on need.
                </p>
              </form>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card" style={{ background: '#E8F5E9', borderColor: '#C8E6C9' }}>
                <h3 style={{ fontFamily: 'Playfair Display,serif', color: '#2D6A4F', marginBottom: 12 }}>Eligibility</h3>
                {[
                  'Resident of Maharashtra (priority to Amravati district)',
                  'Differently-abled or physically handicapped individual',
                  'From a low-income / BPL household',
                  'Does not already own a mobility aid',
                  'Can provide disability certificate',
                ].map((e, i) => (
                  <p key={i} style={{ fontSize: 13, color: 'var(--text-mid)', marginBottom: 8, display: 'flex', gap: 8 }}>
                    <span style={{ color: '#2D6A4F', fontWeight: 700 }}>✓</span>
                    {e}
                  </p>
                ))}
              </div>

              <div className="card">
                <h3 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 12 }}>Process After Applying</h3>
                {[
                  ['1', 'Application reviewed by our team'],
                  ['2', 'Home visit & verification'],
                  ['3', 'Approval communicated via phone'],
                  ['4', 'Tricycle distribution ceremony'],
                ].map(([n, s]) => (
                  <div key={n} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
                    <div style={{ minWidth: 28, height: 28, background: '#2D6A4F', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 13, fontWeight: 700 }}>{n}</div>
                    <p style={{ fontSize: 13, color: 'var(--text-mid)', paddingTop: 4 }}>{s}</p>
                  </div>
                ))}
              </div>

              <div className="card">
                <p style={{ fontWeight: 700, color: 'var(--text-dark)', marginBottom: 8 }}>Want to sponsor a tricycle?</p>
                <p style={{ fontSize: 13, color: 'var(--text-light)', marginBottom: 12 }}>A tricycle costs approximately ₹8,000–₹15,000. Your donation can directly restore someone's mobility.</p>
                <a href="/donate" style={{ display: 'block', textAlign: 'center', padding: '10px 0', background: '#2D6A4F', color: 'white', borderRadius: 8, fontWeight: 600, textDecoration: 'none', fontSize: 14 }}>
                  Donate for Tricycle →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Tricycle;
