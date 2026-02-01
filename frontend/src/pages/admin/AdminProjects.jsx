import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../utils/api'
import AdminSidebar from '../../components/AdminSidebar'

const AdminProjects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects')
      if (res.data?.projects) setProjects(res.data.projects)
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('adminToken')
        navigate('/admin/login')
      }
    }
    setLoading(false)
  }

  useEffect(() => { fetchProjects() }, [])

  const deleteProject = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المشروع؟')) return
    try {
      await api.delete(`/projects/${id}`)
      setProjects(prev => prev.filter(p => p._id !== id))
    } catch (err) {
      alert('حدث خطأ في الحذف')
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      <AdminSidebar />
      <main style={{ flex: 1, padding: '32px', marginLeft: '240px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: '700' }}>إدارة الأعمال</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', marginTop: '4px' }}>{projects.length} مشروع</p>
          </div>
          <Link to="/admin/projects/new" style={{
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            color: '#0a0a0a',
            textDecoration: 'none',
            padding: '10px 22px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            + إضافة مشروع جديد
          </Link>
        </div>

        {/* Projects Table */}
        <div style={{
          background: '#111',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.06)',
          overflow: 'hidden',
        }}>
          {loading ? (
            <div style={{ padding: '60px', textAlign: 'center', color: 'rgba(255,255,255,0.3)' }}>جاري التحميل...</div>
          ) : projects.length === 0 ? (
            <div style={{ padding: '60px', textAlign: 'center' }}>
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '16px', marginBottom: '16px' }}>لا توجد أعمال بعد</p>
              <Link to="/admin/projects/new" style={{ color: '#e8d5b7', textDecoration: 'none', fontSize: '14px' }}>
                أنشئ مشروعك الأول →
              </Link>
            </div>
          ) : (
            <>
              {/* Table Header */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr 180px 160px 140px',
                padding: '14px 20px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                background: 'rgba(255,255,255,0.02)',
              }}>
                {['#', 'المشروع', 'السيارة', 'الخدمة', 'الإجراءات'].map(h => (
                  <div key={h} style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'right' }}>{h}</div>
                ))}
              </div>

              {/* Table Rows */}
              {projects.map((project, index) => (
                <div key={project._id} style={{
                  display: 'grid',
                  gridTemplateColumns: '60px 1fr 180px 160px 140px',
                  padding: '16px 20px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  alignItems: 'center',
                  direction: 'rtl',
                }}>
                  <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '13px' }}>#{index + 1}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '40px', height: '40px',
                      borderRadius: '8px',
                      background: project.images?.[0] ? `url(${project.images[0]}) center/cover` : '#1a1a1a',
                      flexShrink: 0,
                    }} />
                    <div>
                      <div style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{project.title}</div>
                      <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>
                        {project.tags?.join(' • ') || 'لا فئات'}
                      </div>
                    </div>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>
                    {project.carBrand} {project.carModel || ''}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px' }}>{project.serviceType || '-'}</span>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <Link to={`/admin/projects/edit/${project._id}`} style={{
                      color: '#e8d5b7',
                      textDecoration: 'none',
                      fontSize: '12px',
                      background: 'rgba(232,213,183,0.1)',
                      padding: '6px 12px',
                      borderRadius: '6px',
                    }}>
                      تعديل
                    </Link>
                    <button onClick={() => deleteProject(project._id)} style={{
                      color: '#ef4444',
                      background: 'rgba(239,68,68,0.1)',
                      border: 'none',
                      fontSize: '12px',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}>
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        <style>{`
          @media (max-width: 900px) {
            main { margin-left: 0 !important; padding: 16px !important; }
            div[style*="grid-template-columns: 60px"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </main>
    </div>
  )
}

export default AdminProjects
