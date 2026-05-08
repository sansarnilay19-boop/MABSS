import React, { useState } from 'react'
import axios from 'axios'

const AMOUNTS = [500, 1000, 2500, 5000, 10000, 25000]
const CAUSES = [
  {
    value: 'general',
    label: '🌟 General Fund',
    desc: 'Goes where needed most'
  },
  { value: 'school', label: '🏫 School Program', desc: 'Educate a child' },
  { value: 'tricycle', label: '♿ Tricycle Fund', desc: 'Restore mobility' },
  { value: 'blood_camp', label: '🩸 Blood Camp', desc: 'Organise blood drives' }
]

const Donate = () => {
  const [form, setForm] = useState({
    donorName: '',
    email: '',
    phone: '',
    amount: 1000,
    cause: 'general',
    message: '',
    panNumber: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  })
  const [customAmount, setCustomAmount] = useState('')
  const [step, setStep] = useState(1) // 1 = form, 2 = payment, 3 = confirm
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [txnId, setTxnId] = useState('')

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleAmountSelect = amt => {
    setForm({ ...form, amount: amt })
    setCustomAmount('')
  }

  const handleCustomAmount = e => {
    setCustomAmount(e.target.value)
    setForm({ ...form, amount: Number(e.target.value) })
  }

  const handleProceed = e => {
    e.preventDefault()
    setError('')
    if (!form.donorName || !form.email || !form.phone || !form.amount) {
      setError('Please fill in all required fields.')
      return
    }
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleConfirm = async e => {
    e.preventDefault()
    setError('')
    if (!txnId.trim()) {
      setError('Please enter your UPI Transaction ID to confirm.')
      return
    }
    setLoading(true)
    try {
      // Save donation record with txn ID
      await axios.post('/api/donations/manual', {
        ...form,
        paymentId: txnId,
        paymentStatus: 'completed',
        paymentMethod: 'upi_qr'
      })
      setSuccess(true)
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to save donation. Please contact us.'
      )
    } finally {
      setLoading(false)
    }
  }

  // UPI payment link (opens UPI app directly on mobile)
  const upiLink = `upi://pay?pa=YOUR_UPI_ID@bank&pn=Mangalmurti+Seva+Samiti&am=${form.amount}&cu=INR&tn=Donation+for+${form.cause}`

  if (success)
    return (
      <div
        style={{
          minHeight: '100vh',
          paddingTop: 120,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FFF8EE'
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: 480, padding: 40 }}>
          <div style={{ fontSize: '4rem', marginBottom: 20 }}>🙏</div>
          <h2
            style={{
              fontFamily: 'Playfair Display,serif',
              fontSize: '2rem',
              color: 'var(--text-dark)',
              marginBottom: 16
            }}
          >
            Thank You, {form.donorName}!
          </h2>
          <p
            style={{
              color: 'var(--text-light)',
              marginBottom: 12,
              lineHeight: 1.7
            }}
          >
            Your donation of{' '}
            <strong style={{ color: 'var(--saffron-dark)' }}>
              ₹{form.amount.toLocaleString('en-IN')}
            </strong>{' '}
            has been recorded. We will send a confirmation to{' '}
            <strong>{form.email}</strong> shortly.
          </p>
          <p
            style={{
              color: 'var(--text-light)',
              fontSize: '0.9rem',
              marginBottom: 8
            }}
          >
            Transaction ID:{' '}
            <strong style={{ color: 'var(--text-dark)' }}>{txnId}</strong>
          </p>
          
          <div
            style={{
              background: 'rgba(232,104,26,0.08)',
              borderRadius: 12,
              padding: '16px 20px',
              marginBottom: 28
            }}
          >
            <p
              style={{
                color: 'var(--saffron-dark)',
                fontStyle: 'italic',
                fontFamily: 'Playfair Display,serif'
              }}
            >
              "The meaning of life is to find your gift. The purpose of life is
              to give it away."
            </p>
          </div>
          <button
            className='btn-primary'
            onClick={() => {
              setSuccess(false)
              setStep(1)
              setTxnId('')
              setForm({
                donorName: '',
                email: '',
                phone: '',
                amount: 1000,
                cause: 'general',
                message: '',
                panNumber: '',
                address: '',
                city: '',
                state: '',
                pincode: ''
              })
            }}
          >
            Donate Again
          </button>
        </div>
      </div>
    )

  return (
    <>
      {/* PAGE HEADER */}
      <div
        style={{
          paddingTop: 120,
          paddingBottom: 48,
          background: 'linear-gradient(135deg, #FDF0E0, #FFF8EE)',
          textAlign: 'center'
        }}
      >
        <div className='container'>
          <span className='section-tag'>Support Our Cause</span>
          <h1
            style={{
              fontFamily: 'Playfair Display,serif',
              fontSize: 'clamp(2rem,4vw,3rem)',
              marginTop: 12,
              marginBottom: 16
            }}
          >
            Make a Donation
          </h1>
          <p
            style={{
              color: 'var(--text-light)',
              maxWidth: 540,
              margin: '0 auto',
              fontSize: '1.05rem'
            }}
          >
            Your generosity powers our work. Donate via UPI — simple, instant,
            and secure.
          </p>

          {/* STEP INDICATOR */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 0,
              marginTop: 28
            }}
          >
            {['Fill Details', 'Pay via UPI', 'Confirm'].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background:
                        step > i
                          ? 'var(--saffron)'
                          : step === i + 1
                          ? 'var(--saffron)'
                          : 'rgba(232,104,26,0.2)',
                      color: step >= i + 1 ? 'white' : 'var(--saffron-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 14
                    }}
                  >
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      color:
                        step === i + 1
                          ? 'var(--saffron-dark)'
                          : 'var(--text-light)',
                      fontWeight: step === i + 1 ? 700 : 400
                    }}
                  >
                    {s}
                  </span>
                </div>
                {i < 2 && (
                  <div
                    style={{
                      width: 60,
                      height: 2,
                      background:
                        step > i + 1
                          ? 'var(--saffron)'
                          : 'rgba(232,104,26,0.2)',
                      margin: '0 8px',
                      marginBottom: 20
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className='form-section'>
        <div className='container'>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 360px',
              gap: 40,
              maxWidth: 1100,
              margin: '0 auto',
              alignItems: 'start'
            }}
          >
            {/* STEP 1 — DONATION DETAILS FORM */}
            {step === 1 && (
              <div className='form-card' style={{ maxWidth: '100%' }}>
                <h2
                  style={{
                    fontFamily: 'Playfair Display,serif',
                    fontSize: '1.6rem',
                    marginBottom: 28
                  }}
                >
                  Donation Details
                </h2>

                {error && <div className='alert alert-error'>{error}</div>}

                <form onSubmit={handleProceed}>
                  {/* Choose Cause */}
                  <div style={{ marginBottom: 24 }}>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: 12,
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--text-mid)',
                        textTransform: 'uppercase',
                        letterSpacing: 0.5
                      }}
                    >
                      Choose a Cause
                    </label>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 10
                      }}
                    >
                      {CAUSES.map(c => (
                        <div
                          key={c.value}
                          onClick={() => setForm({ ...form, cause: c.value })}
                          style={{
                            padding: '12px 14px',
                            border: `2px solid ${
                              form.cause === c.value
                                ? 'var(--saffron)'
                                : '#E8E0D8'
                            }`,
                            borderRadius: 10,
                            cursor: 'pointer',
                            background:
                              form.cause === c.value
                                ? 'rgba(232,104,26,0.06)'
                                : 'var(--warm-white)',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: 14 }}>
                            {c.label}
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: 'var(--text-light)',
                              marginTop: 2
                            }}
                          >
                            {c.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Amount */}
                  <div style={{ marginBottom: 24 }}>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: 12,
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--text-mid)',
                        textTransform: 'uppercase',
                        letterSpacing: 0.5
                      }}
                    >
                      Donation Amount (₹)
                    </label>
                    <div className='amount-grid'>
                      {AMOUNTS.map(a => (
                        <button
                          key={a}
                          type='button'
                          className={`amount-btn${
                            form.amount === a && !customAmount
                              ? ' selected'
                              : ''
                          }`}
                          onClick={() => handleAmountSelect(a)}
                        >
                          ₹{a.toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>
                    <input
                      type='number'
                      placeholder='Enter custom amount'
                      value={customAmount}
                      onChange={handleCustomAmount}
                      min='10'
                      style={{ width: '100%' }}
                    />
                  </div>

                  {/* Personal Info */}
                  <div className='form-grid'>
                    <div className='form-group'>
                      <label>Full Name *</label>
                      <input
                        name='donorName'
                        value={form.donorName}
                        onChange={handleChange}
                        required
                        placeholder='Your full name'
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
                    <div className='form-group full'>
                      <label>Email *</label>
                      <input
                        type='email'
                        name='email'
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder='your@email.com'
                      />
                    </div>
                    <div className='form-group full'>
                      <label>Address</label>
                      <input
                        name='address'
                        value={form.address}
                        onChange={handleChange}
                        placeholder='Street address'
                      />
                    </div>
                    <div className='form-group'>
                      <label>City</label>
                      <input
                        name='city'
                        value={form.city}
                        onChange={handleChange}
                        placeholder='City'
                      />
                    </div>
                    <div className='form-group'>
                      <label>State</label>
                      <input
                        name='state'
                        value={form.state}
                        onChange={handleChange}
                        placeholder='State'
                      />
                    </div>
                    <div className='form-group full'>
                      <label>Message (Optional)</label>
                      <textarea
                        name='message'
                        value={form.message}
                        onChange={handleChange}
                        placeholder='A word of encouragement...'
                      />
                    </div>
                  </div>

                  <button type='submit' className='submit-btn'>
                    Proceed to Payment → ₹
                    {(form.amount || 0).toLocaleString('en-IN')}
                  </button>
                </form>
              </div>
            )}

            {/* STEP 2 — QR CODE PAYMENT */}
            {step === 2 && (
              <div
                className='form-card'
                style={{ maxWidth: '100%', textAlign: 'center' }}
              >
                <button
                  onClick={() => setStep(1)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'none',
                    border: 'none',
                    color: 'var(--saffron-dark)',
                    cursor: 'pointer',
                    fontWeight: 600,
                    marginBottom: 24,
                    fontSize: 14
                  }}
                >
                  ← Back
                </button>

                <h2
                  style={{
                    fontFamily: 'Playfair Display,serif',
                    fontSize: '1.6rem',
                    marginBottom: 8
                  }}
                >
                  Pay via UPI
                </h2>
                <p style={{ color: 'var(--text-light)', marginBottom: 28 }}>
                  Scan the QR code below using any UPI app
                </p>

                {/* AMOUNT BADGE */}
                <div
                  style={{
                    display: 'inline-block',
                    background: 'rgba(232,104,26,0.1)',
                    border: '2px solid var(--saffron)',
                    borderRadius: 12,
                    padding: '10px 28px',
                    marginBottom: 28
                  }}
                >
                  <p
                    style={{
                      fontSize: 13,
                      color: 'var(--text-light)',
                      marginBottom: 2
                    }}
                  >
                    Amount to Pay
                  </p>
                  <p
                    style={{
                      fontFamily: 'Playfair Display,serif',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: 'var(--saffron-dark)'
                    }}
                  >
                    ₹{form.amount.toLocaleString('en-IN')}
                  </p>
                </div>

                {/* QR CODE IMAGE */}
                <div
                  style={{
                    display: 'inline-block',
                    padding: 16,
                    background: 'white',
                    borderRadius: 16,
                    border: '2px solid var(--border)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    marginBottom: 20
                  }}
                >
                  {/* Replace the src below with your actual QR code image path */}
                  <img
                    src='/qr-code.jpeg'
                    alt='UPI QR Code'
                    style={{ width: 220, height: 220, objectFit: 'contain' }}
                    onError={e => {
                      e.target.style.display = 'none'
                      e.target.parentNode.innerHTML = `
                        <div style="width:220px;height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f5f0ea;border-radius:8px;gap:12px">
                          <div style="font-size:3rem">📱</div>
                          <p style="font-size:13px;color:#7A6555;text-align:center;padding:0 16px">Add your QR code image as<br/><strong>client/public/qr-code.png</strong></p>
                        </div>`
                    }}
                  />
                </div>

                {/* UPI ID */}
                <div
                  style={{
                    background: 'var(--cream)',
                    borderRadius: 10,
                    padding: '12px 20px',
                    marginBottom: 8,
                    display: 'inline-block'
                  }}
                >
                  <p
                    style={{
                      fontSize: 12,
                      color: 'var(--text-light)',
                      marginBottom: 2
                    }}
                  >
                    UPI ID
                  </p>
                  <p
                    style={{
                      fontWeight: 700,
                      color: 'var(--text-dark)',
                      fontSize: 16
                    }}
                  >
                    YOUR_UPI_ID@bank
                  </p>
                </div>

                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-light)',
                    marginBottom: 24
                  }}
                >
                  Replace with your actual UPI ID in Donate.js
                </p>

                {/* OPEN UPI APP BUTTON (works on mobile) */}
                <div style={{ marginBottom: 28 }}>
                  <a
                    href={upiLink}
                    style={{
                      display: 'inline-block',
                      padding: '12px 28px',
                      background: '#2D6A4F',
                      color: 'white',
                      borderRadius: 10,
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: 14
                    }}
                  >
                    📱 Open UPI App (Mobile)
                  </a>
                </div>

                {/* STEPS */}
                <div
                  style={{
                    textAlign: 'left',
                    background: 'var(--cream)',
                    borderRadius: 12,
                    padding: '20px 24px',
                    marginBottom: 28
                  }}
                >
                  <p
                    style={{
                      fontWeight: 700,
                      color: 'var(--text-dark)',
                      marginBottom: 12
                    }}
                  >
                    How to Pay:
                  </p>
                  {[
                    'Open any UPI app (GPay, PhonePe, Paytm, BHIM)',
                    'Scan the QR code or enter UPI ID manually',
                    `Enter amount: ₹${form.amount.toLocaleString('en-IN')}`,
                    'Add note: Donation - ' + form.cause,
                    'Complete payment and note your Transaction ID',
                    'Come back here and enter your Transaction ID below'
                  ].map((s, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 10,
                        marginBottom: 8,
                        alignItems: 'flex-start'
                      }}
                    >
                      <span
                        style={{
                          minWidth: 22,
                          height: 22,
                          background: 'var(--saffron)',
                          color: 'white',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 11,
                          fontWeight: 700,
                          marginTop: 1
                        }}
                      >
                        {i + 1}
                      </span>
                      <span style={{ fontSize: 13, color: 'var(--text-mid)' }}>
                        {s}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  className='btn-primary'
                  style={{ width: '100%' }}
                  onClick={() => {
                    setStep(3)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  I've Paid — Enter Transaction ID →
                </button>
              </div>
            )}

            {/* STEP 3 — CONFIRM TRANSACTION */}
            {step === 3 && (
              <div className='form-card' style={{ maxWidth: '100%' }}>
                <button
                  onClick={() => setStep(2)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'none',
                    border: 'none',
                    color: 'var(--saffron-dark)',
                    cursor: 'pointer',
                    fontWeight: 600,
                    marginBottom: 24,
                    fontSize: 14
                  }}
                >
                  ← Back
                </button>

                <h2
                  style={{
                    fontFamily: 'Playfair Display,serif',
                    fontSize: '1.6rem',
                    marginBottom: 8
                  }}
                >
                  Confirm Your Donation
                </h2>
                <p style={{ color: 'var(--text-light)', marginBottom: 28 }}>
                  Enter the Transaction ID from your UPI app to complete the
                  process.
                </p>

                {error && <div className='alert alert-error'>{error}</div>}

                {/* SUMMARY */}
                <div
                  style={{
                    background: 'var(--cream)',
                    borderRadius: 12,
                    padding: '20px 24px',
                    marginBottom: 24
                  }}
                >
                  <p
                    style={{
                      fontWeight: 700,
                      color: 'var(--text-dark)',
                      marginBottom: 12
                    }}
                  >
                    Donation Summary
                  </p>
                  {[
                    ['Donor', form.donorName],
                    ['Amount', `₹${form.amount.toLocaleString('en-IN')}`],
                    ['Cause', form.cause.replace('_', ' ')],
                    ['Email', form.email],
                    ['Phone', form.phone]
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                        fontSize: 14
                      }}
                    >
                      <span style={{ color: 'var(--text-light)' }}>{k}</span>
                      <span
                        style={{
                          color: 'var(--text-dark)',
                          fontWeight: 600,
                          textTransform: 'capitalize'
                        }}
                      >
                        {v}
                      </span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleConfirm}>
                  <div className='form-group' style={{ marginBottom: 24 }}>
                    <label>UPI Transaction ID *</label>
                    <input
                      value={txnId}
                      onChange={e => setTxnId(e.target.value)}
                      required
                      placeholder='e.g. 123456789012 or T2024XXXXXXXXX'
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        letterSpacing: 1
                      }}
                    />
                    <p
                      style={{
                        fontSize: 12,
                        color: 'var(--text-light)',
                        marginTop: 6
                      }}
                    >
                      Find Transaction ID in your UPI app under Payment History
                    </p>
                  </div>

                  <button
                    type='submit'
                    className='submit-btn'
                    disabled={loading}
                  >
                    {loading ? '⏳ Saving...' : '✅ Confirm Donation'}
                  </button>
                </form>
              </div>
            )}

            {/* SIDEBAR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* UPI APPS */}
              <div className='card'>
                <p
                  style={{
                    fontWeight: 700,
                    color: 'var(--text-dark)',
                    marginBottom: 16
                  }}
                >
                  Accepted UPI Apps
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 10
                  }}
                >
                  {[
                    { name: 'Google Pay', emoji: '🟢' },
                    { name: 'PhonePe', emoji: '🟣' },
                    { name: 'Paytm', emoji: '🔵' },
                    { name: 'BHIM', emoji: '🟠' },
                    { name: 'Amazon Pay', emoji: '🟡' },
                    { name: 'Any Bank App', emoji: '🏦' }
                  ].map((app, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 10px',
                        background: 'var(--cream)',
                        borderRadius: 8
                      }}
                    >
                      <span>{app.emoji}</span>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 500,
                          color: 'var(--text-mid)'
                        }}
                      >
                        {app.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* IMPACT */}
              {[
                {
                  icon: '🏫',
                  cause: 'School',
                  what: '₹500 buys stationery for 5 children',
                  sub: '₹2500 funds a child for a month'
                },
                {
                  icon: '♿',
                  cause: 'Tricycle',
                  what: '₹5000 covers half a tricycle',
                  sub: '₹10000 funds one complete tricycle'
                },
                {
                  icon: '🩸',
                  cause: 'Blood Camp',
                  what: '₹1000 covers supplies for 2 donors',
                  sub: '₹5000 helps run a full camp'
                }
              ].map((item, i) => (
                <div key={i} className='card' style={{ padding: 20 }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start'
                    }}
                  >
                    <span style={{ fontSize: '2rem' }}>{item.icon}</span>
                    <div>
                      <p
                        style={{
                          fontWeight: 700,
                          color: 'var(--text-dark)',
                          marginBottom: 4
                        }}
                      >
                        {item.cause}
                      </p>
                      <p
                        style={{
                          fontSize: 13,
                          color: 'var(--text-mid)',
                          marginBottom: 2
                        }}
                      >
                        {item.what}
                      </p>
                      <p style={{ fontSize: 12, color: 'var(--text-light)' }}>
                        {item.sub}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* BANK TRANSFER */}
              <div className='card' style={{ padding: 20 }}>
                <p
                  style={{
                    fontWeight: 700,
                    color: 'var(--text-dark)',
                    marginBottom: 12
                  }}
                >
                  🏦 Bank Transfer
                </p>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  {[
                    [
                      'Account Name',
                      'Mangalmurti Aarogya va Bahuuddeshiya Seva Samiti'
                    ],
                    ['Bank', 'Bank of Maharashtra'],
                    ['A/C No.', '60571143383'],
                    ['IFSC', 'MAHB0000021']
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        paddingBottom: 8,
                        borderBottom: '1px solid var(--border)'
                      }}
                    >
                      <span
                        style={{
                          color: 'var(--text-light)',
                          fontSize: 11,
                          textTransform: 'uppercase',
                          letterSpacing: 0.5
                        }}
                      >
                        {k}
                      </span>
                      <span
                        style={{
                          color: 'var(--text-dark)',
                          fontWeight: 600,
                          fontSize: 13
                        }}
                      >
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Donate
