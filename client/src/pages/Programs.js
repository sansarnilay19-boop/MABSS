import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Programs = () => {
  const navigate = useNavigate()
  const [tricycleStats, setTricycleStats] = useState({ distributed: 0 })

  useEffect(() => {
    axios
      .get('/api/tricycle/stats')
      .then(r => setTricycleStats(r.data))
      .catch(() => {})
  }, [])

  return (
    <>
      <div
        style={{
          paddingTop: 120,
          paddingBottom: 64,
          background: 'linear-gradient(135deg, #FDF0E0 0%, #FFF8EE 100%)',
          textAlign: 'center'
        }}
      >
        <div className='container'>
          <span className='section-tag'>Our Work</span>
          <h1
            style={{
              fontFamily: 'Playfair Display,serif',
              fontSize: 'clamp(2rem,4vw,3rem)',
              marginTop: 12,
              marginBottom: 20
            }}
          >
            Programs & Initiatives
          </h1>
          <p
            style={{
              color: 'var(--text-light)',
              maxWidth: 580,
              margin: '0 auto',
              fontSize: '1.05rem'
            }}
          >
            Three core programs, one shared mission — building a community where
            every person can thrive.
          </p>
        </div>
      </div>

      {/* SCHOOL PROGRAM */}
      <section className='section'>
        <div className='container'>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 48,
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ fontSize: '4rem', marginBottom: 16 }}>🏫</div>
              <span
                className='section-tag'
                style={{
                  background: 'rgba(232,104,26,0.1)',
                  color: 'var(--saffron-dark)'
                }}
              >
                Education
              </span>
              <h2
                className='section-title'
                style={{ textAlign: 'left', marginTop: 12 }}
              >
                Pre-Primary English Medium School
              </h2>
              <p
                style={{
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 16
                }}
              >
                We operate a free English medium pre-primary school for children
                from low-income families in rural villages. Many parents dream
                of giving their children a good education but cannot afford
                private school fees. Our school bridges this gap.
              </p>
              <p
                style={{
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 24
                }}
              >
                We provide trained teachers, free uniforms, textbooks,
                stationery, and a mid-day meal. Children aged 3–6 receive a
                strong foundation in English, Mathematics, and life skills that
                prepares them for a brighter future.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginBottom: 24
                }}
              >
                {[
                  { icon: '👧', label: '200+ Children Enrolled' },
                  { icon: '📚', label: 'Free Books & Uniforms' },
                  { icon: '🍱', label: 'Daily Mid-Day Meal' },
                  { icon: '👩‍🏫', label: 'Qualified Teachers' }
                ].map((f, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      background: '#FFF3E0',
                      borderRadius: 10
                    }}
                  >
                    <span>{f.icon}</span>
                    <span
                      style={{
                        fontSize: 13,
                        color: 'var(--text-mid)',
                        fontWeight: 500
                      }}
                    >
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
              <button
                className='btn-primary'
                onClick={() => navigate('/donate')}
              >
                Support This Program
              </button>
            </div>
            <div
              style={{
                background: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
                borderRadius: 24,
                padding: 40,
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '6rem', marginBottom: 24 }}>📖</div>
              <blockquote
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '1.2rem',
                  color: 'var(--text-dark)',
                  fontStyle: 'italic',
                  lineHeight: 1.6
                }}
              >
                "Education is the most powerful weapon which you can use to
                change the world."
              </blockquote>
              <p
                style={{
                  marginTop: 12,
                  color: 'var(--text-light)',
                  fontSize: 13
                }}
              >
                — Nelson Mandela
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRICYCLE PROGRAM */}
      <section className='section section-dark'>
        <div className='container'>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 48,
              alignItems: 'center'
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
                borderRadius: 24,
                padding: 40,
                textAlign: 'center',
                order: 1
              }}
            >
              <div style={{ fontSize: '6rem', marginBottom: 24 }}>♿</div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12
                }}
              >
                {[
                  {
                    num: (tricycleStats.distributed || 0) + 35,
                    label: 'Tricycles Donated'
                  },
                  { num: '15+', label: 'Villages Covered' },
                  { num: '100%', label: 'Free of Cost' },
                  { num: '∞', label: 'Dignity Restored' }
                ].map((s, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'white',
                      borderRadius: 10,
                      padding: '14px 10px',
                      textAlign: 'center'
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'Playfair Display,serif',
                        fontSize: '1.6rem',
                        fontWeight: 900,
                        color: '#2D6A4F'
                      }}
                    >
                      {s.num}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-light)' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ order: 2 }}>
              <div style={{ fontSize: '4rem', marginBottom: 16 }}>♿</div>
              <span
                className='section-tag'
                style={{ background: 'rgba(45,106,79,0.1)', color: '#2D6A4F' }}
              >
                Disability Support
              </span>
              <h2
                className='section-title'
                style={{ textAlign: 'left', marginTop: 12 }}
              >
                Tricycle Distribution for the Differently-Abled
              </h2>
              <p
                style={{
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 16
                }}
              >
                Mobility is a fundamental right. Many differently-abled
                individuals in rural Maharashtra lack access to even basic means
                of transport, limiting their ability to work, socialize, and
                live with independence.
              </p>
              <p
                style={{
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 24
                }}
              >
                Our tricycle distribution program identifies deserving
                individuals through village-level surveys, verifies eligibility,
                and provides high-quality tricycles free of cost — powered by
                your generous donations.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  className='btn-primary'
                  style={{ background: '#2D6A4F' }}
                  onClick={() => navigate('/donate')}
                >
                  Donate a Tricycle
                </button>
                <button
                  className='btn-secondary'
                  style={{ borderColor: '#2D6A4F', color: '#2D6A4F' }}
                  onClick={() => navigate('/tricycle')}
                >
                  Apply for Tricycle
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOOD CAMP PROGRAM */}
      <section className='section'>
        <div className='container'>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 48,
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ fontSize: '4rem', marginBottom: 16 }}>🩸</div>
              <span
                className='section-tag'
                style={{ background: 'rgba(193,18,31,0.1)', color: '#C1121F' }}
              >
                Healthcare
              </span>
              <h2
                className='section-title'
                style={{ textAlign: 'left', marginTop: 12 }}
              >
                Blood Donation Camps
              </h2>
              <p
                style={{
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 16
                }}
              >
                Blood shortage is a critical challenge for rural hospitals and
                patients in need. Our regular blood donation camps create
                awareness, build a voluntary donor base, and ensure blood is
                available when lives are on the line.
              </p>
              <p
                style={{
                  color: 'var(--text-light)',
                  lineHeight: 1.8,
                  marginBottom: 24
                }}
              >
                We conduct camps in coordination with certified blood banks and
                government hospitals, following all safety protocols. All blood
                groups are accepted. Donors receive health check-ups,
                refreshments, and certificates.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginBottom: 24
                }}
              >
                {[
                  { icon: '🩺', label: 'Health Check Before Donation' },
                  { icon: '🏥', label: 'Certified Blood Banks' },
                  { icon: '🍊', label: 'Refreshments Provided' },
                  { icon: '📜', label: 'Certificate of Appreciation' }
                ].map((f, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      background: '#FFEBEE',
                      borderRadius: 10
                    }}
                  >
                    <span>{f.icon}</span>
                    <span
                      style={{
                        fontSize: 13,
                        color: 'var(--text-mid)',
                        fontWeight: 500
                      }}
                    >
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
              <button
                className='btn-primary'
                style={{ background: '#C1121F' }}
                onClick={() => navigate('/blood-camp')}
              >
                Register as Donor
              </button>
            </div>
            <div
              style={{
                background: 'linear-gradient(135deg, #FFEBEE, #FFCDD2)',
                borderRadius: 24,
                padding: 40,
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '5rem', marginBottom: 20 }}>🩸</div>
              <p
                style={{
                  fontFamily: 'Playfair Display,serif',
                  fontSize: '1.3rem',
                  color: 'var(--text-dark)',
                  fontWeight: 700,
                  marginBottom: 12
                }}
              >
                1 Donation = 3 Lives Saved
              </p>
              <p
                style={{
                  color: 'var(--text-light)',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: 20
                }}
              >
                One blood donation can save up to three lives. With over 1,500
                units collected so far, our camps have potentially saved
                thousands.
              </p>
              <div className='blood-group-grid'>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => (
                  <div className='blood-badge' key={g}>
                    <div className='blood-badge-type'>{g}</div>
                    <div className='blood-badge-label'>Needed</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Programs
