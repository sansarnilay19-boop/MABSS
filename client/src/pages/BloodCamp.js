import React, { useState, useEffect } from 'react'
import axios from 'axios'

const BloodCamp = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    bloodGroup: '',
    age: '',
    weight: '',
    address: '',
    lastDonation: '',
    campDate: 'Next Camp - To Be Announced'
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [stats, setStats] = useState({ total: 0, donated: 0 })

  useEffect(() => {
    axios
      .get('/api/blood/stats')
      .then(r => setStats(r.data))
      .catch(() => {})
  }, [])

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const { data } = await axios.post('/api/blood/register', form)
      setSuccess(data.message)
      setForm({
        name: '',
        email: '',
        phone: '',
        bloodGroup: '',
        age: '',
        weight: '',
        address: '',
        lastDonation: '',
        campDate: 'Next Camp - To Be Announced'
      })
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const eligibility = [
    'Age between 18 and 65 years',
    'Weight above 45 kg',
    'Haemoglobin ≥ 12.5 g/dL',
    'No major illness in last 6 months',
    'Last blood donation at least 3 months ago',
    'Not pregnant or breastfeeding'
  ]

  // Base offline donations + database donated count
  const BASE_UNITS = 2400
  const totalUnits = BASE_UNITS + (stats.donated || 0)
  const BASE_REGISTERED = 300
  const totalRegistered = BASE_REGISTERED + (stats.total || 0)

  return (
    <>
      <div
        style={{
          paddingTop: 120,
          paddingBottom: 48,
          background: 'linear-gradient(135deg, #FFF0F0, #FFF8F8)',
          textAlign: 'center'
        }}
      >
        <div className='container'>
          <span
            className='section-tag'
            style={{ background: 'rgba(193,18,31,0.1)', color: '#C1121F' }}
          >
            Save Lives
          </span>
          <h1
            style={{
              fontFamily: 'Playfair Display,serif',
              fontSize: 'clamp(2rem,4vw,3rem)',
              marginTop: 12,
              marginBottom: 16
            }}
          >
            Blood Donation Camp
          </h1>
          <p
            style={{
              color: 'var(--text-light)',
              maxWidth: 560,
              margin: '0 auto',
              fontSize: '1.05rem'
            }}
          >
            Register to donate blood and be a hero. One donation can save up to
            three lives.
          </p>
        </div>
      </div>

      {/* STATS */}
      <section style={{ padding: '48px 0', background: '#FFEBEE' }}>
        <div className='container'>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
              gap: 20,
              textAlign: 'center'
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '3rem',
                  fontWeight: 900,
                  color: '#C1121F'
                }}
              >
                {totalUnits}+
              </div>
              <div
                style={{
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  marginTop: 4
                }}
              >
                Total Units Collected
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '3rem',
                  fontWeight: 900,
                  color: '#C1121F'
                }}
              >
                {totalRegistered}
              </div>
              <div
                style={{
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  marginTop: 4
                }}
              >
                Registered Donors
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '3rem',
                  fontWeight: 900,
                  color: '#C1121F'
                }}
              >
                20+
              </div>
              <div
                style={{
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  marginTop: 4
                }}
              >
                Camps Organised
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '3rem',
                  fontWeight: 900,
                  color: '#C1121F'
                }}
              >
                {totalUnits * 3}+
              </div>
              <div
                style={{
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  marginTop: 4
                }}
              >
                Lives Potentially Saved
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='form-section'>
        <div className='container'>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 360px',
              gap: 40,
              maxWidth: 1060,
              margin: '0 auto',
              alignItems: 'start'
            }}
          >
            <div className='form-card' style={{ maxWidth: '100%' }}>
              <h2
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '1.6rem',
                  marginBottom: 8
                }}
              >
                Register as Blood Donor
              </h2>
              <p
                style={{
                  color: 'var(--text-light)',
                  fontSize: '0.9rem',
                  marginBottom: 28
                }}
              >
                Fill out the form below and our team will confirm your
                registration.
              </p>

              {success && <div className='alert alert-success'>{success}</div>}
              {error && <div className='alert alert-error'>{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className='form-grid'>
                  <div className='form-group full'>
                    <label>Full Name *</label>
                    <input
                      name='name'
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder='Your full name'
                    />
                  </div>
                  <div className='form-group'>
                    <label>Email</label>
                    <input
                      type='email'
                      name='email'
                      value={form.email}
                      onChange={handleChange}
                      placeholder='your@email.com'
                    />
                  </div>
                  <div className='form-group'>
                    <label>Phone *</label>
                    <input
                      name='phone'
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder='+91 XXXXX XXXXX'
                    />
                  </div>
                  <div className='form-group'>
                    <label>Blood Group *</label>
                    <select
                      name='bloodGroup'
                      value={form.bloodGroup}
                      onChange={handleChange}
                      required
                    >
                      <option value=''>Select Blood Group</option>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
                        g => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div className='form-group'>
                    <label>Age *</label>
                    <input
                      type='number'
                      name='age'
                      value={form.age}
                      onChange={handleChange}
                      required
                      placeholder='Age (18–65)'
                      min='18'
                      max='65'
                    />
                  </div>
                  <div className='form-group'>
                    <label>Weight (kg)</label>
                    <input
                      type='number'
                      name='weight'
                      value={form.weight}
                      onChange={handleChange}
                      placeholder='Min 45 kg'
                    />
                  </div>
                  <div className='form-group full'>
                    <label>Address</label>
                    <input
                      name='address'
                      value={form.address}
                      onChange={handleChange}
                      placeholder='Village / Town, District'
                    />
                  </div>
                  <div className='form-group full'>
                    <label>Last Blood Donation Date (if any)</label>
                    <input
                      type='date'
                      name='lastDonation'
                      value={form.lastDonation}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <button
                  type='submit'
                  className='submit-btn'
                  style={{ background: '#C1121F' }}
                  disabled={loading}
                >
                  {loading ? '⏳ Registering...' : '🩸 Register as Donor'}
                </button>
              </form>
            </div>

            {/* SIDEBAR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div
                className='card'
                style={{ background: '#FFEBEE', borderColor: '#FFCDD2' }}
              >
                <h3
                  style={{
                    fontFamily: 'Playfair Display,serif',
                    color: '#C1121F',
                    marginBottom: 16
                  }}
                >
                  Eligibility Criteria
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10
                  }}
                >
                  {eligibility.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 10,
                        fontSize: 14,
                        color: 'var(--text-mid)'
                      }}
                    >
                      <span style={{ color: '#C1121F', fontWeight: 700 }}>
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className='card'>
                <h3
                  style={{
                    fontFamily: 'Playfair Display,serif',
                    marginBottom: 12
                  }}
                >
                  All Blood Groups Needed
                </h3>
                <div className='blood-group-grid'>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => (
                    <div className='blood-badge' key={g}>
                      <div className='blood-badge-type'>{g}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className='card'
                style={{
                  background: 'rgba(45,106,79,0.05)',
                  borderColor: 'rgba(45,106,79,0.2)'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'Playfair Display,serif',
                    color: '#2D6A4F',
                    marginBottom: 12
                  }}
                >
                  What to Expect on Camp Day
                </h3>
                {[
                  '✅ Registration & ID verification',
                  '🩺 Health check & haemoglobin test',
                  '🩸 Safe, sterile blood collection',
                  '🍊 Refreshments post-donation',
                  '📜 Appreciation certificate'
                ].map((s, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: 13,
                      color: 'var(--text-mid)',
                      marginBottom: 8
                    }}
                  >
                    {s}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default BloodCamp
