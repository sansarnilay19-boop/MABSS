import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError(''); setSuccess('');
    try {
      const { data } = await axios.post('/api/contact', form);
      setSuccess(data.message);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Message failed to send. Please try again.');
    } finally { setLoading(false); }
  };

  const contactInfo = [
    { icon: '📞', title: 'Phone', lines: ['+91 9372090556', '+91 9970154486'] },
    { icon: '✉️', title: 'Email', lines: ['mass.amravti@gmail.com', 'mangalmurti.amravati@gmail.com'] },
    { icon: '📍', title: 'Address', lines: ['At Post Amravati,', 'Taluka Amravati, District Amravati,', 'Maharashtra - 444601'] },
    { icon: '🕐', title: 'Office Hours', lines: ['Monday – Saturday', '11:00 AM – 5:00 PM'] },
  ];

  return (
    <>
      <div style={{ paddingTop: 120, paddingBottom: 48, background: 'linear-gradient(135deg, #FDF0E0, #FFF8EE)', textAlign: 'center' }}>
        <div className="container">
          <span className="section-tag">Get in Touch</span>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 12, marginBottom: 16 }}>
            Contact Us
          </h1>
          <p style={{ color: 'var(--text-light)', maxWidth: 480, margin: '0 auto', fontSize: '1.05rem' }}>
            Have a question, want to volunteer, or need more information? We'd love to hear from you.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, maxWidth: 1100, margin: '0 auto' }}>

            {/* CONTACT INFO */}
            <div>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.8rem', marginBottom: 32, color: 'var(--text-dark)' }}>
                We're Here to Help
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {contactInfo.map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16 }}>
                    <div style={{ fontSize: '1.6rem', minWidth: 40, marginTop: 2 }}>{c.icon}</div>
                    <div>
                      <p style={{ fontWeight: 700, color: 'var(--text-dark)', marginBottom: 4 }}>{c.title}</p>
                      {c.lines.map((l, j) => (
                        <p key={j} style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>{l}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 40, padding: 28, background: 'rgba(232,104,26,0.06)', borderRadius: 16, border: '1px solid rgba(232,104,26,0.15)' }}>
                <h3 style={{ fontFamily: 'Playfair Display,serif', color: 'var(--saffron-dark)', marginBottom: 12 }}>Ways to Get Involved</h3>
                {[
                  '🤝 Volunteer for events and programs',
                  '🎓 Sponsor a child\'s education',
                  '♿ Fund a tricycle donation',
                  '🩸 Organise a blood donation drive',
                  '📣 Spread the word in your network',
                ].map((item, i) => (
                  <p key={i} style={{ fontSize: 14, color: 'var(--text-mid)', marginBottom: 8 }}>{item}</p>
                ))}
              </div>
            </div>

            {/* FORM */}
            <div className="form-card" style={{ maxWidth: '100%' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', marginBottom: 28 }}>Send a Message</h2>

              {success && <div className="alert alert-success">{success}</div>}
              {error && <div className="alert alert-error">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Full name" />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="form-group full">
                    <label>Email *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" />
                  </div>
                  <div className="form-group full">
                    <label>Subject *</label>
                    <select name="subject" value={form.subject} onChange={handleChange} required>
                      <option value="">Select a subject</option>
                      <option value="donation">About Donations</option>
                      <option value="volunteer">Volunteering</option>
                      <option value="school">School Program</option>
                      <option value="tricycle">Tricycle Program</option>
                      <option value="blood">Blood Donation Camp</option>
                      <option value="partnership">Partnership / CSR</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label>Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required placeholder="How can we help you?" style={{ minHeight: 140 }} />
                  </div>
                </div>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? '⏳ Sending...' : '📨 Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
