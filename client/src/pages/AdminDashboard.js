import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import AdminGallery from '../components/AdminGallery'

const tabs = [
  'Dashboard',
  'Donations',
  'Blood Donors',
  'Tricycle Requests',
  'Messages',
  'Gallery'
]

const TAB_ICONS = {
  Dashboard: '📊',
  Donations: '💰',
  'Blood Donors': '🩸',
  'Tricycle Requests': '♿',
  Messages: '✉️',
  Gallery: '📷'
}

const AdminDashboard = () => {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [data, setData] = useState({
    dashboard: null,
    donations: [],
    blood: [],
    tricycle: [],
    messages: []
  })
  const [loading, setLoading] = useState(false)
  const [showAddBloodForm, setShowAddBloodForm] = useState(false)
  const [newDonor, setNewDonor] = useState({
    name: '',
    email: '',
    phone: '',
    bloodGroup: '',
    age: '',
    weight: '',
    address: '',
    status: 'donated'
  })
  const [addBloodLoading, setAddBloodLoading] = useState(false)

  const fetchData = async tab => {
    if (tab === 'Gallery') return // Gallery manages its own data
    setLoading(true)
    try {
      if (tab === 'Dashboard') {
        const r = await axios.get('/api/admin/dashboard')
        setData(d => ({ ...d, dashboard: r.data }))
      } else if (tab === 'Donations') {
        const r = await axios.get('/api/donations')
        setData(d => ({ ...d, donations: r.data }))
      } else if (tab === 'Blood Donors') {
        const r = await axios.get('/api/blood')
        setData(d => ({ ...d, blood: r.data }))
      } else if (tab === 'Tricycle Requests') {
        const r = await axios.get('/api/tricycle')
        setData(d => ({ ...d, tricycle: r.data }))
      } else if (tab === 'Messages') {
        const r = await axios.get('/api/contact')
        setData(d => ({ ...d, messages: r.data }))
      }
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (!admin) {
      navigate('/admin')
      return
    }
    fetchData(activeTab)
  }, [activeTab, admin])

  const handleLogout = () => {
    logout()
    navigate('/admin')
  }

  const statusBadge = s => {
    const map = {
      completed: 'badge-green',
      pending: 'badge-orange',
      failed: 'badge-red',
      registered: 'badge-orange',
      distributed: 'badge-green',
      approved: 'badge-green',
      rejected: 'badge-red',
      attended: 'badge-green',
      donated: 'badge-green',
      under_review: 'badge-orange'
    }
    return (
      <span className={`badge ${map[s] || 'badge-orange'}`}>
        {s?.replace('_', ' ')}
      </span>
    )
  }

  const renderDashboard = () => {
    const d = data.dashboard
    if (!d) return <p style={{ color: 'var(--text-light)' }}>Loading...</p>
    return (
      <>
        <h2 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 24 }}>
          Dashboard Overview
        </h2>
        <div className='admin-stat-grid'>
          {[
            {
              label: 'Total Donations',
              val: `₹${(d.totalDonations || 0).toLocaleString('en-IN')}`,
              sub: `${d.donationCount} donors`
            },
            { label: 'Blood Donors', val: d.bloodDonors, sub: 'Registered' },
            {
              label: 'Unread Messages',
              val: d.unreadMessages,
              sub: 'Need response'
            },
            {
              label: 'Tricycle Requests',
              val: d.tricycleStats?.reduce((a, t) => a + t.count, 0) || 0,
              sub: 'Total applications'
            }
          ].map((s, i) => (
            <div className='admin-stat' key={i}>
              <div className='admin-stat-num'>{s.val}</div>
              <div className='admin-stat-label'>{s.label}</div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--text-light)',
                  marginTop: 2
                }}
              >
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className='admin-card'>
          <h3
            style={{ fontFamily: 'Playfair Display,serif', marginBottom: 16 }}
          >
            Quick Actions
          </h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              'Donations',
              'Blood Donors',
              'Tricycle Requests',
              'Messages',
              'Gallery'
            ].map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                style={{
                  padding: '10px 20px',
                  background: 'var(--cream)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: 13,
                  color: 'var(--text-mid)',
                  transition: 'all 0.2s'
                }}
                onMouseOver={e => {
                  e.target.style.background = 'var(--saffron)'
                  e.target.style.color = 'white'
                }}
                onMouseOut={e => {
                  e.target.style.background = 'var(--cream)'
                  e.target.style.color = 'var(--text-mid)'
                }}
              >
                {TAB_ICONS[t]} {t}
              </button>
            ))}
          </div>
        </div>

        <div className='admin-card'>
          <h3
            style={{ fontFamily: 'Playfair Display,serif', marginBottom: 16 }}
          >
            Tricycle Status Breakdown
          </h3>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {d.tricycleStats?.map((s, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 20px',
                  background: 'var(--cream)',
                  borderRadius: 10,
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: '1.4rem',
                    color: 'var(--saffron-dark)'
                  }}
                >
                  {s.count}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-light)' }}>
                  {s._id?.replace('_', ' ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    )
  }

  const renderDonations = () => (
    <>
      <h2 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 24 }}>
        Donations ({data.donations.length})
      </h2>
      <div className='admin-card'>
        <div className='table-wrap'>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Amount</th>
                <th>Cause</th>
                <th>Status</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {data.donations.map(d => (
                <tr key={d._id}>
                  <td>{new Date(d.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>{d.donorName}</td>
                  <td style={{ fontWeight: 700, color: 'var(--saffron-dark)' }}>
                    ₹{d.amount?.toLocaleString('en-IN')}
                  </td>
                  <td>{d.cause?.replace('_', ' ')}</td>
                  <td>{statusBadge(d.paymentStatus)}</td>
                  <td style={{ color: 'var(--text-light)' }}>{d.email}</td>
                </tr>
              ))}
              {!data.donations.length && (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      textAlign: 'center',
                      color: 'var(--text-light)',
                      padding: 32
                    }}
                  >
                    No donations yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )

const renderBlood = () => {
  const handleAddDonor = async e => {
    e.preventDefault()
    setAddBloodLoading(true)
    try {
      await axios.post('/api/blood/register', newDonor)
      setNewDonor({
        name: '',
        email: '',
        phone: '',
        bloodGroup: '',
        age: '',
        weight: '',
        address: '',
        status: 'donated'
      })
      setShowAddBloodForm(false)
      const r = await axios.get('/api/blood')
      setData(d => ({ ...d, blood: r.data }))
    } catch {
      alert('Failed to add donor. Please try again.')
    } finally {
      setAddBloodLoading(false)
    }
  }

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24
        }}
      >
        <h2 style={{ fontFamily: 'Playfair Display,serif' }}>
          Blood Donors ({data.blood.length})
        </h2>
        <button
          onClick={() => setShowAddBloodForm(!showAddBloodForm)}
          style={{
            padding: '10px 20px',
            background: '#C1121F',
            color: 'white',
            border: 'none',
            borderRadius: 10,
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: 14
          }}
        >
          {showAddBloodForm ? '✕ Cancel' : '+ Add Donor'}
        </button>
      </div>

      {showAddBloodForm && (
        <div
          className='admin-card'
          style={{ marginBottom: 24, borderLeft: '4px solid #C1121F' }}
        >
          <h3
            style={{
              fontFamily: 'Playfair Display,serif',
              marginBottom: 20,
              color: '#C1121F'
            }}
          >
            Add New Donor
          </h3>
          <form onSubmit={handleAddDonor}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 16,
                marginBottom: 16
              }}
            >
              <div className='form-group'>
                <label>Full Name *</label>
                <input
                  value={newDonor.name}
                  onChange={e =>
                    setNewDonor({ ...newDonor, name: e.target.value })
                  }
                  required
                  placeholder="Donor's full name"
                />
              </div>
              <div className='form-group'>
                <label>Phone *</label>
                <input
                  value={newDonor.phone}
                  onChange={e =>
                    setNewDonor({ ...newDonor, phone: e.target.value })
                  }
                  required
                  placeholder='+91 XXXXX XXXXX'
                />
              </div>
              <div className='form-group'>
                <label>Email</label>
                <input
                  type='email'
                  value={newDonor.email}
                  onChange={e =>
                    setNewDonor({ ...newDonor, email: e.target.value })
                  }
                  placeholder='email@example.com'
                />
              </div>
              <div className='form-group'>
                <label>Blood Group *</label>
                <select
                  value={newDonor.bloodGroup}
                  onChange={e =>
                    setNewDonor({ ...newDonor, bloodGroup: e.target.value })
                  }
                  required
                >
                  <option value=''>Select</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className='form-group'>
                <label>Age *</label>
                <input
                  type='number'
                  value={newDonor.age}
                  onChange={e =>
                    setNewDonor({ ...newDonor, age: e.target.value })
                  }
                  required
                  placeholder='Age'
                  min='18'
                  max='65'
                />
              </div>
              <div className='form-group'>
                <label>Weight (kg)</label>
                <input
                  type='number'
                  value={newDonor.weight}
                  onChange={e =>
                    setNewDonor({ ...newDonor, weight: e.target.value })
                  }
                  placeholder='Weight in kg'
                />
              </div>
              <div className='form-group'>
                <label>Address</label>
                <input
                  value={newDonor.address}
                  onChange={e =>
                    setNewDonor({ ...newDonor, address: e.target.value })
                  }
                  placeholder='Village / Town'
                />
              </div>
              <div className='form-group'>
                <label>Status</label>
                <select
                  value={newDonor.status}
                  onChange={e =>
                    setNewDonor({ ...newDonor, status: e.target.value })
                  }
                >
                  <option value='registered'>Registered</option>
                  <option value='attended'>Attended</option>
                  <option value='donated'>Donated</option>
                  <option value='deferred'>Deferred</option>
                </select>
              </div>
            </div>
            <button
              type='submit'
              disabled={addBloodLoading}
              style={{
                padding: '10px 28px',
                background: '#C1121F',
                color: 'white',
                border: 'none',
                borderRadius: 10,
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: 14
              }}
            >
              {addBloodLoading ? '⏳ Adding...' : '🩸 Add Donor'}
            </button>
          </form>
        </div>
      )}

      <div className='admin-card'>
        <div className='table-wrap'>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Blood Group</th>
                <th>Age</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Update</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.blood.map(b => (
                <tr key={b._id}>
                  <td>{new Date(b.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>{b.name}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: '#C1121F' }}>
                      {b.bloodGroup}
                    </span>
                  </td>
                  <td>{b.age}</td>
                  <td>{b.phone}</td>
                  <td>{statusBadge(b.status)}</td>
                  <td>
                    <select
                      value={b.status}
                      onChange={async e => {
                        try {
                          await axios.patch(`/api/blood/${b._id}/status`, {
                            status: e.target.value
                          })
                          setData(d => ({
                            ...d,
                            blood: d.blood.map(item =>
                              item._id === b._id
                                ? { ...item, status: e.target.value }
                                : item
                            )
                          }))
                        } catch {
                          alert('Failed to update status.')
                        }
                      }}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 8,
                        border: '1.5px solid var(--border)',
                        fontSize: 13,
                        background: 'var(--warm-white)',
                        cursor: 'pointer',
                        color: 'var(--text-dark)'
                      }}
                    >
                      <option value='registered'>Registered</option>
                      <option value='attended'>Attended</option>
                      <option value='donated'>Donated</option>
                      <option value='deferred'>Deferred</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={async () => {
                        if (
                          !window.confirm(
                            `Delete donor ${b.name}? This cannot be undone.`
                          )
                        )
                          return
                        try {
                          await axios.delete(`/api/blood/${b._id}`)
                          setData(d => ({
                            ...d,
                            blood: d.blood.filter(item => item._id !== b._id)
                          }))
                        } catch {
                          alert('Failed to delete.')
                        }
                      }}
                      style={{
                        padding: '6px 12px',
                        background: 'rgba(193,18,31,0.08)',
                        border: '1px solid rgba(193,18,31,0.2)',
                        borderRadius: 8,
                        color: '#C1121F',
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 600
                      }}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!data.blood.length && (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      textAlign: 'center',
                      color: 'var(--text-light)',
                      padding: 32
                    }}
                  >
                    No registrations yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
};

  const renderTricycle = () => (
    <>
      <h2 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 24 }}>
        Tricycle Requests ({data.tricycle.length})
      </h2>
      <div className='admin-card'>
        <div className='table-wrap'>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Applicant</th>
                <th>Village</th>
                <th>Age</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Update</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.tricycle.map(t => (
                <tr key={t._id}>
                  <td>{new Date(t.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>{t.applicantName}</td>
                  <td>{t.village}</td>
                  <td>{t.age}</td>
                  <td>{t.phone}</td>
                  <td>{statusBadge(t.status)}</td>
                  <td>
                    <select
                      value={t.status}
                      onChange={async e => {
                        try {
                          await axios.patch(`/api/tricycle/${t._id}/status`, {
                            status: e.target.value
                          })
                          setData(d => ({
                            ...d,
                            tricycle: d.tricycle.map(item =>
                              item._id === t._id
                                ? { ...item, status: e.target.value }
                                : item
                            )
                          }))
                        } catch {
                          alert('Failed to update status. Please try again.')
                        }
                      }}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 8,
                        border: '1.5px solid var(--border)',
                        fontSize: 13,
                        background: 'var(--warm-white)',
                        cursor: 'pointer',
                        color: 'var(--text-dark)'
                      }}
                    >
                      <option value='pending'>Pending</option>
                      <option value='under_review'>Under Review</option>
                      <option value='approved'>Approved</option>
                      <option value='distributed'>Distributed</option>
                      <option value='rejected'>Rejected</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={async () => {
                        if (
                          !window.confirm(
                            `Delete request from ${t.applicantName}? This cannot be undone.`
                          )
                        )
                          return
                        try {
                          await axios.delete(`/api/tricycle/${t._id}`)
                          setData(d => ({
                            ...d,
                            tricycle: d.tricycle.filter(
                              item => item._id !== t._id
                            )
                          }))
                        } catch {
                          alert('Failed to delete. Please try again.')
                        }
                      }}
                      style={{
                        padding: '6px 12px',
                        background: 'rgba(193,18,31,0.08)',
                        border: '1px solid rgba(193,18,31,0.2)',
                        borderRadius: 8,
                        color: '#C1121F',
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 600
                      }}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!data.tricycle.length && (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      textAlign: 'center',
                      color: 'var(--text-light)',
                      padding: 32
                    }}
                  >
                    No applications yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )

  const renderMessages = () => (
    <>
      <h2 style={{ fontFamily: 'Playfair Display,serif', marginBottom: 24 }}>
        Messages ({data.messages.length})
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {data.messages.map(m => (
          <div
            key={m._id}
            className='admin-card'
            style={{
              borderLeft: `4px solid ${
                m.isRead ? 'var(--border)' : 'var(--saffron)'
              }`
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 8
              }}
            >
              <div>
                <span style={{ fontWeight: 700, color: 'var(--text-dark)' }}>
                  {m.name}
                </span>
                <span
                  style={{
                    color: 'var(--text-light)',
                    fontSize: 13,
                    marginLeft: 8
                  }}
                >
                  {m.email}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-light)' }}>
                  {new Date(m.createdAt).toLocaleDateString('en-IN')}
                </span>
                {!m.isRead && <span className='badge badge-orange'>New</span>}
              </div>
            </div>
            <p
              style={{
                fontWeight: 600,
                color: 'var(--text-dark)',
                marginBottom: 6,
                fontSize: 14
              }}
            >
              {m.subject}
            </p>
            <p
              style={{
                color: 'var(--text-light)',
                fontSize: 14,
                lineHeight: 1.6
              }}
            >
              {m.message}
            </p>
          </div>
        ))}
        {!data.messages.length && (
          <div
            className='admin-card'
            style={{
              textAlign: 'center',
              color: 'var(--text-light)',
              padding: 40
            }}
          >
            No messages yet
          </div>
        )}
      </div>
    </>
  )

  const renderContent = () => {
    if (activeTab === 'Gallery') return <AdminGallery />
    if (loading)
      return (
        <div
          style={{
            textAlign: 'center',
            padding: 60,
            color: 'var(--text-light)'
          }}
        >
          ⏳ Loading...
        </div>
      )
    switch (activeTab) {
      case 'Dashboard':
        return renderDashboard()
      case 'Donations':
        return renderDonations()
      case 'Blood Donors':
        return renderBlood()
      case 'Tricycle Requests':
        return renderTricycle()
      case 'Messages':
        return renderMessages()
      default:
        return null
    }
  }

  return (
    <div className='admin-layout'>
      {/* SIDEBAR */}
      <aside className='admin-sidebar'>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '2rem', marginBottom: 8 }}>🕉️</div>
          <p
            style={{
              color: 'white',
              fontWeight: 700,
              fontSize: 13,
              lineHeight: 1.4
            }}
          >
            Mangalmurti Seva Samiti
          </p>
          <p
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: 12,
              marginTop: 4
            }}
          >
            Admin Panel
          </p>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {tabs.map(t => (
            <button
              key={t}
              className={`sidebar-link${activeTab === t ? ' active' : ''}`}
              onClick={() => setActiveTab(t)}
            >
              {TAB_ICONS[t]} {t}
            </button>
          ))}
        </nav>
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            marginTop: 32,
            paddingTop: 24
          }}
        >
          <p
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: 12,
              marginBottom: 6
            }}
          >
            Logged in as
          </p>
          <p
            style={{
              color: 'white',
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 12
            }}
          >
            {admin?.name}
          </p>
          <a
            href='/'
            target='_blank'
            rel='noreferrer'
            style={{
              display: 'block',
              textAlign: 'center',
              padding: '7px 0',
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.7)',
              borderRadius: 8,
              fontSize: 12,
              textDecoration: 'none',
              marginBottom: 8
            }}
          >
            🌐 View Website
          </a>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '8px 0',
              background: 'rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: 13
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className='admin-main'>{renderContent()}</main>
    </div>
  )
}

export default AdminDashboard
