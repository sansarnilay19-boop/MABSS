import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const CATEGORIES = [
  { value: 'school', label: '🏫 School' },
  { value: 'tricycle', label: '♿ Tricycles' },
  { value: 'blood', label: '🩸 Blood Camp' },
  { value: 'events', label: '🎉 Events' },
];

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [filterCat, setFilterCat] = useState('all');

  const [form, setForm] = useState({ title: '', desc: '', category: 'school' });
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const fileRef = useRef();

  useEffect(() => { fetchImages(); }, [filterCat]);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/gallery?category=${filterCat}`);
      setImages(data);
    } catch { setImages([]); }
    setLoading(false);
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) { setError('Please select an image file'); return; }
    setUploading(true); setError(''); setSuccess('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', form.title);
      formData.append('desc', form.desc);
      formData.append('category', form.category);

      await axios.post('/api/gallery/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setSuccess('Image uploaded successfully!');
      setForm({ title: '', desc: '', category: 'school' });
      setFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = '';
      fetchImages();
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
    } finally { setUploading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image permanently?')) return;
    try {
      await axios.delete(`/api/gallery/${id}`);
      setSuccess('Image deleted.');
      fetchImages();
    } catch { setError('Delete failed.'); }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`/api/gallery/${editItem._id}`, {
        title: editItem.title,
        desc: editItem.desc,
        category: editItem.category
      });
      setSuccess('Updated successfully!');
      setEditItem(null);
      fetchImages();
    } catch { setError('Update failed.'); }
  };

  return (
    <div>
      <h2 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 8 }}>📷 Gallery Manager</h2>
      <p style={{ color: 'var(--text-light)', marginBottom: 28, fontSize: 14 }}>
        Upload, manage and delete photos shown on the public gallery page.
      </p>

      {success && <div className="alert alert-success" onClick={() => setSuccess('')}>{success} ✕</div>}
      {error && <div className="alert alert-error" onClick={() => setError('')}>{error} ✕</div>}

      {/* UPLOAD FORM */}
      <div className="admin-card" style={{ marginBottom: 32 }}>
        <h3 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 20, fontSize: '1.2rem' }}>
          Upload New Photo
        </h3>
        <form onSubmit={handleUpload}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

            {/* DROP ZONE */}
            <div
              onDrop={handleDrop}
              onDragOver={e => e.preventDefault()}
              onClick={() => fileRef.current.click()}
              style={{
                gridColumn: '1 / -1',
                border: `2px dashed ${preview ? 'var(--saffron)' : '#E8E0D8'}`,
                borderRadius: 12, padding: 24, textAlign: 'center',
                cursor: 'pointer', background: preview ? 'rgba(232,104,26,0.04)' : 'var(--warm-white)',
                transition: 'all 0.2s', position: 'relative', minHeight: 160
              }}
            >
              {preview ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img
                    src={preview} alt="preview"
                    style={{ maxHeight: 180, maxWidth: '100%', borderRadius: 8, objectFit: 'cover' }}
                  />
                  <button
                    type="button"
                    onClick={e => { e.stopPropagation(); setPreview(null); setFile(null); if (fileRef.current) fileRef.current.value = ''; }}
                    style={{
                      position: 'absolute', top: -10, right: -10,
                      width: 28, height: 28, borderRadius: '50%', background: '#C1121F',
                      color: 'white', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 700
                    }}
                  >×</button>
                  <p style={{ color: 'var(--saffron-dark)', fontSize: 13, marginTop: 8, fontWeight: 600 }}>
                    {file?.name}
                  </p>
                </div>
              ) : (
                <>
                  <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>📁</div>
                  <p style={{ color: 'var(--text-mid)', fontWeight: 600, marginBottom: 4 }}>
                    Click or drag & drop to upload
                  </p>
                  <p style={{ color: 'var(--text-light)', fontSize: 12 }}>
                    JPG, PNG, WebP, GIF — Max 5MB
                  </p>
                </>
              )}
              <input
                ref={fileRef} type="file" accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>

            {/* TITLE */}
            <div className="form-group">
              <label>Photo Title *</label>
              <input
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required placeholder="e.g. School Opening Day 2024"
              />
            </div>

            {/* CATEGORY */}
            <div className="form-group">
              <label>Category *</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>

            {/* DESCRIPTION */}
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Description (optional)</label>
              <input
                value={form.desc}
                onChange={e => setForm({ ...form, desc: e.target.value })}
                placeholder="Brief description of this photo"
              />
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={uploading || !file}
            style={{ marginTop: 20, maxWidth: 280 }}
          >
            {uploading ? '⏳ Uploading...' : '📤 Upload Photo'}
          </button>
        </form>
      </div>

      {/* FILTER TABS */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {[{ value: 'all', label: 'All' }, ...CATEGORIES].map(c => (
          <button
            key={c.value}
            onClick={() => setFilterCat(c.value)}
            className={`cause-tab${filterCat === c.value ? ' active' : ''}`}
          >
            {c.label}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', color: 'var(--text-light)', fontSize: 13, alignSelf: 'center' }}>
          {images.length} photo{images.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* EDIT MODAL */}
      {editItem && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24
        }}>
          <div style={{ background: 'white', borderRadius: 20, padding: 32, maxWidth: 480, width: '100%' }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 20 }}>Edit Photo Details</h3>
            <form onSubmit={handleEdit}>
              <div className="form-group" style={{ marginBottom: 16 }}>
                <label>Title</label>
                <input value={editItem.title} onChange={e => setEditItem({ ...editItem, title: e.target.value })} required />
              </div>
              <div className="form-group" style={{ marginBottom: 16 }}>
                <label>Category</label>
                <select value={editItem.category} onChange={e => setEditItem({ ...editItem, category: e.target.value })}>
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 20 }}>
                <label>Description</label>
                <input value={editItem.desc || ''} onChange={e => setEditItem({ ...editItem, desc: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" className="submit-btn" style={{ flex: 1 }}>Save Changes</button>
                <button type="button" onClick={() => setEditItem(null)} style={{ flex: 1, padding: '12px 0', border: '1.5px solid var(--border)', borderRadius: 10, background: 'white', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* IMAGE GRID */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-light)' }}>⏳ Loading...</div>
      ) : images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 48, background: 'var(--cream)', borderRadius: 16 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📷</div>
          <p style={{ color: 'var(--text-light)' }}>No photos uploaded yet. Upload your first photo above!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {images.map(img => (
            <div key={img._id} style={{
              background: 'white', borderRadius: 14, overflow: 'hidden',
              border: '1px solid var(--border)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              {/* IMAGE */}
              <div style={{ height: 160, overflow: 'hidden', background: '#f5f0ea', position: 'relative' }}>
                <img
                  src={`http://localhost:5000${img.imageUrl}`}
                  alt={img.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute', top: 8, left: 8,
                  background: 'rgba(0,0,0,0.55)', color: 'white',
                  padding: '2px 8px', borderRadius: 100, fontSize: 10, fontWeight: 600,
                  textTransform: 'capitalize'
                }}>
                  {img.category}
                </span>
              </div>

              {/* INFO */}
              <div style={{ padding: '12px 14px' }}>
                <p style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-dark)', marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {img.title}
                </p>
                {img.desc && (
                  <p style={{ fontSize: 11, color: 'var(--text-light)', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {img.desc}
                  </p>
                )}
                <p style={{ fontSize: 10, color: 'var(--text-light)', marginBottom: 10 }}>
                  {new Date(img.createdAt).toLocaleDateString('en-IN')}
                </p>

                {/* ACTIONS */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => setEditItem({ ...img })}
                    style={{
                      flex: 1, padding: '6px 0', background: 'var(--cream)',
                      border: '1px solid var(--border)', borderRadius: 6,
                      cursor: 'pointer', fontSize: 12, fontWeight: 600, color: 'var(--text-mid)'
                    }}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(img._id)}
                    style={{
                      flex: 1, padding: '6px 0', background: 'rgba(193,18,31,0.06)',
                      border: '1px solid rgba(193,18,31,0.2)', borderRadius: 6,
                      cursor: 'pointer', fontSize: 12, fontWeight: 600, color: '#C1121F'
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
