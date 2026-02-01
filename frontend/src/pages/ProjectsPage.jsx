import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

const ProjectsPage = () => {
  const [projects, setProjects] = useState([])
  const [allTags, setAllTags] = useState(['الكل'])
  const [activeTag, setActiveTag] = useState('الكل')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/projects').then(res => {
      if (res.data?.projects) {
        setProjects(res.data.projects)
        const tags = new Set()
        res.data.projects.forEach(p => p.tags?.forEach(t => tags.add(t)))
        setAllTags(['الكل', ...tags])
      }
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const filtered = activeTag === 'الكل' ? projects : projects.filter(p => p.tags?.includes(activeTag))

  return (
    <div style={{ direction: 'rtl', minHeight: '100vh', paddingTop: '72px' }}>
      {/* Page Header */}
      <section style={{
        padding: '100px 24px 60px',
        background: 'linear-gradient(180deg, #111 0%, #0a0a0a 100%)',
        textAlign: 'center',
      }}>
        <span style={{ color: '#e8d5b7', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}>Portfolio</span>
        <h1 style={{ color: '#fff', fontSize: '48px', fontWeight: '700', marginTop: '12px', letterSpacing: '-1px' }}>
          أعمالنا
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', maxWidth: '500px', margin: '16px auto 0', lineHeight: '1.8' }}>
          استعرض مجموعة من أبرز المشاريع التي نفذناها بدقة واحترافية.
        </p>
      </section>

      {/* Tags Filter */}
      <section style={{ padding: '0 24px 48px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                background: activeTag === tag ? 'linear-gradient(135deg, #e8d5b7, #c4a76c)' : 'rgba(255,255,255,0.06)',
                color: activeTag === tag ? '#0a0a0a' : 'rgba(255,255,255,0.6)',
                border: 'none',
                padding: '10px 22px',
                borderRadius: '30px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section style={{ padding: '0 24px 100px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'rgba(255,255,255,0.3)', fontSize: '18px' }}>
              جاري التحميل...
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'rgba(255,255,255,0.3)', fontSize: '18px' }}>
              لا توجد أعمال في هذه الفئة حالياً
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '24px',
            }}>
              {filtered.map(project => (
                <Link key={project._id} to={`/projects/${project._id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: '#111',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.06)',
                    transition: 'transform 0.3s, border-color 0.3s',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(232,213,183,0.3)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)' }}
                  >
                    <div style={{
                      height: '220px',
                      background: project.images?.[0]
                        ? `url(${project.images[0]}) center/cover`
                        : 'linear-gradient(135deg, #1a1a1a, #222)',
                      position: 'relative',
                      flexShrink: 0,
                    }}>
                      {!project.images?.[0] && (
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '56px', opacity: 0.12 }}>🚗</span>
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '24px', flex: 1 }}>
                      <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: '600', marginBottom: '10px' }}>{project.title}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', lineHeight: '1.7', marginBottom: '16px' }}>
                        {project.description?.substring(0, 120)}...
                      </p>
                      {project.tags?.length > 0 && (
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {project.tags.map((tag, i) => (
                            <span key={i} style={{
                              background: 'rgba(232,213,183,0.1)',
                              color: '#e8d5b7',
                              padding: '4px 10px',
                              borderRadius: '20px',
                              fontSize: '12px',
                            }}>{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
