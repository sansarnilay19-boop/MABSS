import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'school', label: '🏫 School' },
  { key: 'tricycle', label: '♿ Tricycles' },
  { key: 'blood', label: '🩸 Blood Camp' },
  { key: 'events', label: '🎉 Events' },
];

const FALLBACK_EMOJI = {
  school: { emoji: '📚', bg: 'linear-gradient(135deg,#FFF3E0,#FFE0B2)' },
  tricycle: { emoji: '♿', bg: 'linear-gradient(135deg,#E8F5E9,#C8E6C9)' },
  blood: { emoji: '🩸', bg: 'linear-gradient(135deg,#FFEBEE,#FFCDD2)' },
  events: { emoji: '🎉', bg: 'linear-gradient(135deg,#FDF0E0,#FFE0B2)' },
};

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null); // selected image for lightbox

  useEffect(() => {
    fetchImages();
  }, [activeTab]);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/gallery?category=${activeTab}`);
      setImages(data);
    } catch {
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  const fallback = FALLBACK_EMOJI;

  return (
    <>
      {/* LIGHTBOX */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)',
            zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24, cursor: 'zoom-out'
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: 860, width: '100%', position: 'relative' }}>
            <img
              src={`http://localhost:5000${lightbox.imageUrl}`}
              alt={lightbox.title}
              style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', borderRadius: 12 }}
            />
            <div style={{ background: 'rgba(0,0,0,0.6)', padding: '12px 20px', borderRadius: '0 0 12px 12px' }}>
              <p style={{ color: 'white', fontWeight: 700, marginBottom: 4 }}>{lightbox.title}</p>
              {lightbox.desc && <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{lightbox.desc}</p>}
            </div>
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute', top: -16, right: -16,
                width: 36, height: 36, borderRadius: '50%',
                background: 'white', border: 'none', fontSize: 18,
                cursor: 'pointer', fontWeight: 700, color: '#333'
              }}
            >×</button>
          </div>
        </div>
      )}

      {/* PAGE HEADER */}
      <div style={{
        paddingTop: 120, paddingBottom: 48,
        background: 'linear-gradient(135deg, #FDF0E0, #FFF8EE)', textAlign: 'center'
      }}>
        <div className="container">
          <span className="section-tag">Our Journey</span>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(2rem,4vw,3rem)', marginTop: 12, marginBottom: 16 }}>
            Gallery
          </h1>
          <p style={{ color: 'var(--text-light)', maxWidth: 480, margin: '0 auto', fontSize: '1.05rem' }}>
            A glimpse into the work we do and the lives we touch every day.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* TABS */}
          <div className="cause-tabs">
            {TABS.map(t => (
              <button
                key={t.key}
                className={`cause-tab${activeTab === t.key ? ' active' : ''}`}
                onClick={() => setActiveTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* LOADING */}
          {loading && (
            <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-light)' }}>
              ⏳ Loading photos...
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && images.length === 0 && (
            <div style={{
              textAlign: 'center', padding: '60px 24px',
              background: 'var(--cream)', borderRadius: 16
            }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>📷</div>
              <p style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: 'var(--text-dark)', marginBottom: 8 }}>
                No photos yet in this category
              </p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                Photos can be uploaded from the Admin Dashboard → Gallery Manager
              </p>
            </div>
          )}

          {/* GRID */}
          {!loading && images.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 20
            }}>
              {images.map((item) => (
                <div
                  key={item._id}
                  onClick={() => setLightbox(item)}
                  style={{
                    borderRadius: 16, overflow: 'hidden', background: 'white',
                    border: '1px solid var(--border)', transition: 'all 0.3s',
                    cursor: 'zoom-in', boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {/* IMAGE */}
                  <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={`http://localhost:5000${item.imageUrl}`}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                      onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
                      onMouseOut={e => e.target.style.transform = 'scale(1)'}
                      onError={e => {
                        e.target.style.display = 'none';
                        e.target.parentNode.style.background = fallback[item.category]?.bg;
                        e.target.parentNode.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem">${fallback[item.category]?.emoji}</div>`;
                      }}
                    />
                    {/* Category badge */}
                    <span style={{
                      position: 'absolute', top: 10, left: 10,
                      background: 'rgba(0,0,0,0.55)', color: 'white',
                      padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600,
                      textTransform: 'capitalize'
                    }}>
                      {item.category}
                    </span>
                  </div>

                  {/* INFO */}
                  <div style={{ padding: '14px 18px' }}>
                    <p style={{ fontWeight: 700, color: 'var(--text-dark)', marginBottom: 4, fontSize: '0.95rem' }}>
                      {item.title}
                    </p>
                    {item.desc && (
                      <p style={{ color: 'var(--text-light)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    )}
                    <p style={{ color: 'var(--text-light)', fontSize: '0.75rem', marginTop: 8 }}>
                      {new Date(item.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CONTRIBUTE CTA */}
          <div style={{ textAlign: 'center', marginTop: 56, padding: 32, background: 'var(--cream)', borderRadius: 16 }}>
            <p style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.2rem', color: 'var(--text-dark)', marginBottom: 8 }}>
              📸 Were you at one of our events?
            </p>
            <p style={{ color: 'var(--text-light)', marginBottom: 20 }}>
              Send your photos to <strong>mangalmurti.amravati@gmail.com</strong> and we'll add them to the gallery.
            </p>
            <a
              href="/contact"
              style={{
                display: 'inline-block', padding: '10px 24px',
                background: 'var(--saffron)', color: 'white', borderRadius: 8,
                textDecoration: 'none', fontWeight: 600, fontSize: 14
              }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
