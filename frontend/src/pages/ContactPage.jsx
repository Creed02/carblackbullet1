import React, { useState } from 'react'
import api from '../utils/api'

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    carBrand: '',
    carModel: '',
    serviceType: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const serviceTypes = [
    'صيانة عامة',
    'تعديل مرئي (Wrap / Paint)',
    'تعديل أداء (Performance)',
    'تبديل قطع غيار',
    'تنظيف واستعداد',
    'فحص شامل',
    'أخرى',
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/contact', form)
      if (res.data?.success) {
        setSuccess(true)
        setForm({ name: '', phone: '', email: '', carBrand: '', carModel: '', serviceType: '', message: '' })
      }
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ غير متوقع')
    }
    setLoading(false)
  }

  if (success) {
    return (
      <div style={{ direction: 'rtl', minHeight: '100vh', background: '#0a0a0a', paddingTop: '72px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '0 24px' }}>
          <div style={{
            width: '80px', height: '80px',
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            borderRadius: '50%',
            margin: '0 auto 32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '36px',
          }}>✓</div>
          <h2 style={{ color: '#fff', fontSize: '32px', fontWeight: '700', marginBottom: '16px' }}>شكراً!</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', maxWidth: '400px', margin: '0 auto 32px', lineHeight: '1.8' }}>
            تم إرسال رسالتك بنجاح. سنتواصل معك قريباً عبر WhatsApp.
          </p>
          <button onClick={() => setSuccess(false)} style={{
            background: 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
            color: '#0a0a0a',
            border: 'none',
            padding: '12px 28px',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
          }}>
            إرسال طلب آخر
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ direction: 'rtl', minHeight: '100vh', background: '#0a0a0a', paddingTop: '72px' }}>
      {/* Header */}
      <section style={{ padding: '80px 24px 48px', textAlign: 'center' }}>
        <span style={{ color: '#e8d5b7', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}>Contact</span>
        <h1 style={{ color: '#fff', fontSize: '42px', fontWeight: '700', marginTop: '12px', letterSpacing: '-1px' }}>تواصل معنا</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', maxWidth: '480px', margin: '16px auto 0', lineHeight: '1.8' }}>
          أخبرنا عن سيارتك وسنرد عليك عبر WhatsApp في أقرب وقت ممكن.
        </p>
      </section>

      {/* Form */}
      <section style={{ padding: '0 24px 100px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div style={{
            background: '#111',
            borderRadius: '16px',
            padding: '40px',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* Name */}
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="محمد العلي"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+966 5XX XXX XXXX"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Email */}
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="email@example.com"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {/* Service Type */}
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                    نوع الخدمة *
                  </label>
                  <select
                    required
                    value={form.serviceType}
                    onChange={e => setForm({ ...form, serviceType: e.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: form.serviceType ? '#fff' : 'rgba(255,255,255,0.3)',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      cursor: 'pointer',
                      appearance: 'none',
                    }}
                  >
                    <option value="" style={{ background: '#111', color: '#fff' }}>اختر نوع الخدمة</option>
                    {serviceTypes.map(s => (
                      <option key={s} value={s} style={{ background: '#111', color: '#fff' }}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Car Brand & Model */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                    علامة السيارة
                  </label>
                  <input
                    type="text"
                    value={form.carBrand}
                    onChange={e => setForm({ ...form, carBrand: e.target.value })}
                    placeholder="BMW, Mercedes, ..."
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                    الموديل
                  </label>
                  <input
                    type="text"
                    value={form.carModel}
                    onChange={e => setForm({ ...form, carModel: e.target.value })}
                    placeholder="X5, E220, ..."
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
              </div>

              {/* Message */}
              <div style={{ marginTop: '20px' }}>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>
                  رسالة إضافية *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="أخبرنا عن سيارتك وما تحتاجه..."
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: '#fff',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s',
                    fontFamily: 'inherit',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              {error && (
                <div style={{
                  marginTop: '16px',
                  padding: '12px 16px',
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: '8px',
                  color: '#ef4444',
                  fontSize: '14px',
                }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: '28px',
                  width: '100%',
                  background: loading ? 'rgba(232,213,183,0.4)' : 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
                  color: '#0a0a0a',
                  border: 'none',
                  padding: '16px',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'opacity 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                {loading ? 'جاري الإرسال...' : '📲 إرسال عبر WhatsApp'}
              </button>

              <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px', textAlign: 'center', marginTop: '16px' }}>
                سيتم إرسال بيانك تلقائياً إلى رقم الواتساب الخاص بالكراج
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
