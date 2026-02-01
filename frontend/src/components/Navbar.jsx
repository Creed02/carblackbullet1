import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { name: 'الرئيسية', path: '/' },
    { name: 'أعمالنا', path: '/projects' },
    { name: 'تواصل معنا', path: '/contact' },
  ]

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{
              width: '14px',
              height: '14px',
              background: '#0a0a0a',
              borderRadius: '50%',
            }} />
          </div>
          <span style={{
            color: '#fff',
            fontSize: '20px',
            fontWeight: '700',
            letterSpacing: '-0.5px',
            fontFamily: 'system-ui, sans-serif',
          }}>
            Black Bullet
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color: location.pathname === link.path ? '#e8d5b7' : 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: '500',
                transition: 'color 0.2s',
                direction: 'rtl',
              }}
              onMouseEnter={e => e.target.style.color = '#e8d5b7'}
              onMouseLeave={e => e.target.style.color = location.pathname === link.path ? '#e8d5b7' : 'rgba(255,255,255,0.7)'}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
          }}
          className="mobile-menu-btn"
        >
          <div style={{ width: '24px', height: '2px', background: '#fff', marginBottom: '5px', transition: 'all 0.3s' }} />
          <div style={{ width: '24px', height: '2px', background: '#fff', marginBottom: '5px', transition: 'all 0.3s' }} />
          <div style={{ width: '24px', height: '2px', background: '#fff', transition: 'all 0.3s' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(10,10,10,0.98)',
          padding: '20px 24px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                color: '#fff',
                textDecoration: 'none',
                padding: '12px 0',
                fontSize: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                textAlign: 'right',
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
