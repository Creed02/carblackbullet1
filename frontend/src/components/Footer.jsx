import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer style={{
      background: '#0a0a0a',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '60px 24px 30px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '32px', height: '32px',
                background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: '12px', height: '12px', background: '#0a0a0a', borderRadius: '50%' }} />
              </div>
              <span style={{ color: '#fff', fontSize: '18px', fontWeight: '700' }}>Black Bullet</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', lineHeight: '1.7', direction: 'rtl', textAlign: 'right' }}>
              كراج متخصص في صيانة وتعديل السيارات الفاخرة، نقدم خدمات احترافية بأعلى المعايير.
            </p>
          </div>

          {/* Links */}
          <div style={{ textAlign: 'right' }}>
            <h4 style={{ color: '#e8d5b7', fontSize: '14px', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              روابط سريعة
            </h4>
            {[
              { name: 'الرئيسية', path: '/' },
              { name: 'أعمالنا', path: '/projects' },
              { name: 'تواصل معنا', path: '/contact' },
            ].map(link => (
              <Link key={link.path} to={link.path} style={{
                display: 'block',
                color: 'rgba(255,255,255,0.4)',
                textDecoration: 'none',
                fontSize: '14px',
                marginBottom: '10px',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#e8d5b7'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div style={{ textAlign: 'right' }}>
            <h4 style={{ color: '#e8d5b7', fontSize: '14px', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              تواصل معنا
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', marginBottom: '8px' }}>
              📍 الرياض، المملكة العربية السعودية
            </p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', marginBottom: '8px' }}>
              📱 +966 5X XXX XXXX
            </p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
              🕐 السبت - الخميس: 9 ص - 9 م
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '24px',
          textAlign: 'center',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '13px' }}>
            © 2025 Black Bullet Garage. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
