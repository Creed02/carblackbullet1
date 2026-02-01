import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const AdminSidebar = () => {
  const location = useLocation()

  const links = [
    { name: 'لوحة التحكم', path: '/admin', icon: '📊' },
    { name: 'إدارة الأعمال', path: '/admin/projects', icon: '🚗' },
    { name: 'العودة للموقع', path: '/', icon: '🌐', isExternal: true },
  ]

  return (
    <aside style={{
      width: '240px',
      background: '#0d0d0d',
      minHeight: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px',
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: '12px', height: '12px', background: '#0a0a0a', borderRadius: '50%' }} />
          </div>
          <div>
            <div style={{ color: '#fff', fontSize: '15px', fontWeight: '700' }}>Black Bullet</div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}>Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav style={{ flex: 1, padding: '20px 16px' }}>
        {links.map((link) => {
          const isActive = location.pathname === link.path || (link.path === '/admin/projects' && location.pathname.startsWith('/admin/projects'))
          return (
            <Link
              key={link.path}
              to={link.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                marginBottom: '4px',
                background: isActive ? 'rgba(232,213,183,0.1)' : 'transparent',
                color: isActive ? '#e8d5b7' : 'rgba(255,255,255,0.5)',
                fontSize: '14px',
                fontWeight: isActive ? '600' : '500',
                transition: 'all 0.2s',
                borderLeft: isActive ? '3px solid #e8d5b7' : '3px solid transparent',
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' } }}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' } }}
            >
              <span style={{ fontSize: '18px' }}>{link.icon}</span>
              {link.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

export default AdminSidebar
