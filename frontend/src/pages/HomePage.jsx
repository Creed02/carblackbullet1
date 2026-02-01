import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'

const HomePage = () => {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    api.get('/projects?limit=6').then(res => {
      if (res.data?.projects) setProjects(res.data.projects)
    }).catch(() => {})
  }, [])

  return (
    <div style={{ direction: 'rtl' }}>
      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #111 0%, #0a0a0a 100%)',
      }}>
        {/* Background circles decoration */}
        <div style={{
          position: 'absolute',
          width: '600px', height: '600px',
          borderRadius: '50%',
          border: '1px solid rgba(232,213,183,0.06)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          width: '400px', height: '400px',
          borderRadius: '50%',
          border: '1px solid rgba(232,213,183,0.04)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ textAlign: 'center', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          {/* Gold bullet accent */}
          <div style={{
            width: '60px', height: '60px',
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            borderRadius: '50%',
            margin: '0 auto 32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 40px rgba(196,167,108,0.3)',
          }}>
            <div style={{ width: '24px', height: '24px', background: '#0a0a0a', borderRadius: '50%' }} />
          </div>

          <h1 style={{
            color: '#fff',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: '800',
            lineHeight: '1.1',
            marginBottom: '8px',
            letterSpacing: '-2px',
            fontFamily: 'system-ui, sans-serif',
          }}>
            Black Bullet
          </h1>
          <h1 style={{
            color: '#e8d5b7',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: '800',
            lineHeight: '1.1',
            marginBottom: '24px',
            letterSpacing: '-2px',
          }}>
            Garage
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '18px',
            maxWidth: '500px',
            margin: '0 auto 40px',
            lineHeight: '1.8',
          }}>
            كراج متخصص في صيانة وتعديل السيارات الفاخرة. نقدم تجربة استثنائية في كل تعامل.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/projects" style={{
              background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
              color: '#0a0a0a',
              padding: '14px 32px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: '700',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 24px rgba(196,167,108,0.3)' }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none' }}
            >
              شاهد أعمالنا
            </Link>
            <Link to="/contact" style={{
              background: 'transparent',
              color: '#e8d5b7',
              padding: '14px 32px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: '600',
              border: '1px solid rgba(232,213,183,0.3)',
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.target.style.borderColor = '#e8d5b7'}
              onMouseLeave={e => e.target.style.borderColor = 'rgba(232,213,183,0.3)'}
            >
              تواصل معنا
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(180deg, rgba(232,213,183,0.5), transparent)',
          }} />
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '80px 24px', background: '#0a0a0a' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {[
            { num: '200+', label: 'سيارة معالجة' },
            { num: '50+', label: 'عميل راضٍ' },
            { num: '10', label: 'سنوات خبرة' },
          ].map((stat, i) => (
            <div key={i} style={{
              textAlign: 'center',
              padding: '32px 16px',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.02)',
            }}>
              <div style={{ color: '#e8d5b7', fontSize: '36px', fontWeight: '800', marginBottom: '8px' }}>{stat.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section style={{ padding: '80px 24px', background: '#0a0a0a' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <span style={{ color: '#e8d5b7', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}>Featured Work</span>
              <h2 style={{ color: '#fff', fontSize: '40px', fontWeight: '700', marginTop: '12px', letterSpacing: '-1px' }}>
                بعض أعمالنا
              </h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '24px',
            }}>
              {projects.map(project => (
                <Link key={project._id} to={`/projects/${project._id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: '#111',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.06)',
                    transition: 'transform 0.3s, border-color 0.3s',
                    cursor: 'pointer',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(232,213,183,0.3)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)' }}
                  >
                    {/* Project Image Placeholder */}
                    <div style={{
                      height: '200px',
                      background: project.images?.[0]
                        ? `url(${project.images[0]}) center/cover`
                        : 'linear-gradient(135deg, #1a1a1a, #222)',
                      position: 'relative',
                    }}>
                      {!project.images?.[0] && (
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <span style={{ fontSize: '48px', opacity: 0.15 }}>🚗</span>
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '20px' }}>
                      <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>{project.title}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', lineHeight: '1.6' }}>
                        {project.description?.substring(0, 100)}...
                      </p>
                      {project.tags?.length > 0 && (
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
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

            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <Link to="/projects" style={{
                color: '#e8d5b7',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: '600',
                borderBottom: '1px solid rgba(232,213,183,0.4)',
                paddingBottom: '4px',
              }}>
                شاهد كل الأعمال ←
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{
        padding: '100px 24px',
        background: 'linear-gradient(135deg, #111 0%, #0f0f0f 100%)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: '36px', fontWeight: '700', marginBottom: '16px' }}>
            جاهز للبدء؟
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', marginBottom: '32px', lineHeight: '1.8' }}>
            تواصل معنا الآن وأخبرنا عن سيارتك، سنقدم لك أفضل الحلول.
          </p>
          <Link to="/contact" style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            color: '#0a0a0a',
            padding: '16px 40px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: '700',
            transition: 'transform 0.2s',
          }}
            onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
          >
            تواصل معنا
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
