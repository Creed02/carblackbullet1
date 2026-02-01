import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../utils/api'

const ProjectDetail = () => {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    api.get(`/projects/${id}`).then(res => {
      if (res.data?.project) setProject(res.data.project)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a' }}>
      <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '18px' }}>جاري التحميل...</p>
    </div>
  )

  if (!project) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', flexDirection: 'column', gap: '20px' }}>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '20px' }}>المشروع غير موجود</p>
      <Link to="/projects" style={{ color: '#e8d5b7', textDecoration: 'none' }}>← العودة إلى الأعمال</Link>
    </div>
  )

  return (
    <div style={{ direction: 'rtl', minHeight: '100vh', background: '#0a0a0a', paddingTop: '72px' }}>
      {/* Back link */}
      <div style={{ padding: '24px 24px 0', maxWidth: '1200px', margin: '0 auto' }}>
        <Link to="/projects" style={{ color: '#e8d5b7', textDecoration: 'none', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          ← العودة إلى الأعمال
        </Link>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '60px', alignItems: 'start' }}>
          {/* Image Gallery */}
          <div>
            {project.images?.length > 0 ? (
              <>
                <div style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  height: '400px',
                  background: `url(${project.images[activeImage]}) center/cover`,
                  border: '1px solid rgba(255,255,255,0.08)',
                }} />
                {project.images.length > 1 && (
                  <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                    {project.images.map((img, i) => (
                      <div
                        key={i}
                        onClick={() => setActiveImage(i)}
                        style={{
                          width: '72px',
                          height: '72px',
                          borderRadius: '8px',
                          background: `url(${img}) center/cover`,
                          cursor: 'pointer',
                          border: i === activeImage ? '2px solid #e8d5b7' : '2px solid transparent',
                          opacity: i === activeImage ? 1 : 0.5,
                          transition: 'all 0.2s',
                        }}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div style={{
                borderRadius: '12px',
                height: '400px',
                background: 'linear-gradient(135deg, #1a1a1a, #222)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <span style={{ fontSize: '80px', opacity: 0.1 }}>🚗</span>
              </div>
            )}
          </div>

          {/* Project Info */}
          <div>
            {project.tags?.length > 0 && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {project.tags.map((tag, i) => (
                  <span key={i} style={{
                    background: 'rgba(232,213,183,0.1)',
                    color: '#e8d5b7',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    fontSize: '13px',
                  }}>{tag}</span>
                ))}
              </div>
            )}

            <h1 style={{ color: '#fff', fontSize: '36px', fontWeight: '700', marginBottom: '20px', letterSpacing: '-0.5px' }}>
              {project.title}
            </h1>

            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '16px', lineHeight: '1.9', marginBottom: '32px' }}>
              {project.description}
            </p>

            {/* Details Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              padding: '24px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              {project.carBrand && (
                <div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>العلامة</div>
                  <div style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}>{project.carBrand}</div>
                </div>
              )}
              {project.carModel && (
                <div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>الموديل</div>
                  <div style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}>{project.carModel}</div>
                </div>
              )}
              {project.carYear && (
                <div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>السنة</div>
                  <div style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}>{project.carYear}</div>
                </div>
              )}
              {project.serviceType && (
                <div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>نوع الخدمة</div>
                  <div style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}>{project.serviceType}</div>
                </div>
              )}
            </div>

            <Link to="/contact" style={{
              display: 'inline-block',
              marginTop: '32px',
              background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
              color: '#0a0a0a',
              padding: '14px 32px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: '700',
            }}>
              طلب خدمة مماثلة
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1.2fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}

export default ProjectDetail
