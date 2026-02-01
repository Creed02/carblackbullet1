import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../utils/api'
import AdminSidebar from '../../components/AdminSidebar'

const AdminDashboard = () => {
  const [stats, setStats] = useState({ projects: 0, contacts: 0, recentContacts: [], recentProjects: [] })
  const navigate = useNavigate()

  useEffect(() => {
    // Verify token
    api.get('/auth/verify').catch(() => {
      localStorage.removeItem('adminToken')
      navigate('/admin/login')
    })

    // Load stats
    api.get('/projects').then(res => {
      if (res.data?.projects) {
        setStats(prev => ({
          ...prev,
          projects: res.data.projects.length,
          recentProjects: res.data.projects.slice(0, 3),
        }))
      }
    }).catch(() => {})

    api.get('/contacts').then(res => {
      if (res.data?.contacts) {
        setStats(prev => ({
          ...prev,
          contacts: res.data.contacts.length,
          recentContacts: res.data.contacts.slice(0, 5),
        }))
      }
    }).catch(() => {})
  }, [navigate])

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      <AdminSidebar />
      <main style={{ flex: 1, padding: '32px', marginLeft: '240px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: '700' }}>لوحة التحكم</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', marginTop: '4px' }}>مرحباً بك في إدارة الموقع</p>
          </div>
          <button onClick={() => { localStorage.removeItem('adminToken'); navigate('/admin/login') }} style={{
            background: 'rgba(255,255,255,0.06)',
            color: 'rgba(255,255,255,0.6)',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '8px 18px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '13px',
          }}>
            تسجيل الخروج
          </button>
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '32px' }}>
          {[
            { label: 'إجمالي الأعمال', value: stats.projects, icon: '🚗', color: '#e8d5b7' },
            { label: 'طلبات التواصل', value: stats.contacts, icon: '📱', color: '#7dd3fc' },
            { label: 'الزوار هذا الشهر', value: '1,247', icon: '👁️', color: '#a5f3fc' },
          ].map((card, i) => (
            <div key={i} style={{
              background: '#111',
              borderRadius: '12px',
              padding: '24px',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '28px' }}>{card.icon}</span>
                <span style={{ color: card.color, fontSize: '12px', background: `${card.color}15`, padding: '4px 10px', borderRadius: '20px' }}>
                  هذا الشهر
                </span>
              </div>
              <div style={{ color: '#fff', fontSize: '32px', fontWeight: '700' }}>{card.value}</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', marginTop: '4px' }}>{card.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Recent Projects */}
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>آخر الأعمال</h3>
              <Link to="/admin/projects" style={{ color: '#e8d5b7', fontSize: '13px', textDecoration: 'none' }}>عرض الكل</Link>
            </div>
            {stats.recentProjects.length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px', textAlign: 'center', padding: '30px 0' }}>لا توجد أعمال بعد</p>
            ) : (
              stats.recentProjects.map(p => (
                <div key={p._id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <div style={{
                    width: '44px', height: '44px',
                    borderRadius: '8px',
                    background: p.images?.[0] ? `url(${p.images[0]}) center/cover` : '#1a1a1a',
                    flexShrink: 0,
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{p.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>{p.carBrand} {p.carModel}</div>
                  </div>
                  <Link to={`/admin/projects/edit/${p._id}`} style={{ color: '#e8d5b7', fontSize: '12px', textDecoration: 'none' }}>تعديل</Link>
                </div>
              ))
            )}
          </div>

          {/* Recent Contacts */}
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>آخر الطلبات</h3>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>{stats.contacts} طلب</span>
            </div>
            {stats.recentContacts.length === 0 ? (
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px', textAlign: 'center', padding: '30px 0' }}>لا توجد طلبات بعد</p>
            ) : (
              stats.recentContacts.map(c => (
                <div key={c._id} style={{
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  direction: 'rtl',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{c.name}</span>
                    <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px' }}>
                      {new Date(c.createdAt).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', marginTop: '4px' }}>
                    {c.serviceType} • {c.carBrand} {c.carModel}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px', marginTop: '4px' }}>
                    📱 {c.phone}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            main { margin-left: 0 !important; padding: 16px !important; }
            div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
            div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </main>
    </div>
  )
}

export default AdminDashboard
