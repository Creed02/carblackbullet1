import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import api from '../../utils/api'
import AdminSidebar from '../../components/AdminSidebar'

const AdminProjectForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = !!id

  const [form, setForm] = useState({
    title: '',
    description: '',
    carBrand: '',
    carModel: '',
    carYear: '',
    serviceType: '',
    tags: '',
    images: [],
  })
  const [existingImages, setExistingImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (isEditing) {
      setLoading(true)
      api.get(`/projects/${id}`).then(res => {
        if (res.data?.project) {
          const p = res.data.project
          setForm({
            title: p.title || '',
            description: p.description || '',
            carBrand: p.carBrand || '',
            carModel: p.carModel || '',
            carYear: p.carYear || '',
            serviceType: p.serviceType || '',
            tags: p.tags?.join(', ') || '',
            images: [],
          })
          setExistingImages(p.images || [])
        }
      }).catch(() => navigate('/admin/projects'))
      setLoading(false)
    }
  }, [id])

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    setForm(prev => ({ ...prev, images: [...prev.images, ...files] }))
  }

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index))
  }

  const removeNewImage = (index) => {
    setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('description', form.description)
      formData.append('carBrand', form.carBrand)
      formData.append('carModel', form.carModel)
      formData.append('carYear', form.carYear)
      formData.append('serviceType', form.serviceType)
      formData.append('tags', form.tags)
      formData.append('existingImages', JSON.stringify(existingImages))

      form.images.forEach(img => formData.append('images', img))

      let res
      if (isEditing) {
        res = await api.put(`/projects/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      } else {
        res = await api.post('/projects', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      }

      if (res.data?.success) {
        setSuccess(isEditing ? 'تم تحديث المشروع بنجاح!' : 'تم إنشاء المشروع بنجاح!')
        setTimeout(() => navigate('/admin/projects'), 1500)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ غير متوقع')
    }
    setSaving(false)
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    padding: '12px 16px',
    color: '#fff',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  }

  const labelStyle = {
    display: 'block',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '13px',
    marginBottom: '8px',
    textAlign: 'right',
  }

  if (loading) return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      <AdminSidebar />
      <main style={{ flex: 1, marginLeft: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.3)' }}>جاري التحميل...</p>
      </main>
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      <AdminSidebar />
      <main style={{ flex: 1, padding: '32px', marginLeft: '240px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <div>
            <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: '700' }}>
              {isEditing ? 'تعديل المشروع' : 'مشروع جديد'}
            </h1>
          </div>
          <Link to="/admin/projects" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontSize: '14px' }}>
            ← العودة
          </Link>
        </div>

        {/* Form */}
        <div style={{ maxWidth: '800px' }}>
          <div style={{
            background: '#111',
            borderRadius: '12px',
            padding: '32px',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <form onSubmit={handleSubmit} dir="rtl">
              {/* Title */}
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>عنوان المشروع *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="مثال: تعديل شامل BMW X5"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              {/* Description */}
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>الوصف *</label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="وصف تفصيلي للمشروع..."
                  style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
                  onFocus={e => e.target.style.borderColor = 'rgba(232,213,183,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              {/* Car Details Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={labelStyle}>علامة السيارة</label>
                  <input type="text" value={form.carBrand} onChange={e => setForm({ ...form, carBrand: e.target.value })} placeholder="BMW" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>الموديل</label>
                  <input type="text" value={form.carModel} onChange={e => setForm({ ...form, carModel: e.target.value })} placeholder="X5" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>السنة</label>
                  <input type="text" value={form.carYear} onChange={e => setForm({ ...form, carYear: e.target.value })} placeholder="2023" style={inputStyle} />
                </div>
              </div>

              {/* Service Type & Tags */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={labelStyle}>نوع الخدمة</label>
                  <select value={form.serviceType} onChange={e => setForm({ ...form, serviceType: e.target.value })} style={{ ...inputStyle, cursor: 'pointer', appearance: 'none' }}>
                    <option value="" style={{ background: '#111' }}>اختر نوع الخدمة</option>
                    {['صيانة عامة', 'تعديل مرئي', 'تعديل أداء', 'تبديل قطع غيار', 'تنظيف'].map(s => (
                      <option key={s} value={s} style={{ background: '#111' }}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>الفئات (فصلها بفاصلة)</label>
                  <input
                    type="text"
                    value={form.tags}
                    onChange={e => setForm({ ...form, tags: e.target.value })}
                    placeholder="مثال: تعديل, فاخر, BMW"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>الصور</label>

                {/* Existing Images */}
                {existingImages.length > 0 && (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {existingImages.map((img, i) => (
                      <div key={i} style={{ position: 'relative' }}>
                        <div style={{
                          width: '80px', height: '80px',
                          borderRadius: '8px',
                          background: `url(${img}) center/cover`,
                          border: '1px solid rgba(255,255,255,0.1)',
                        }} />
                        <button type="button" onClick={() => removeExistingImage(i)} style={{
                          position: 'absolute', top: '-8px', right: '-8px',
                          width: '22px', height: '22px',
                          borderRadius: '50%',
                          background: '#ef4444',
                          border: 'none',
                          color: '#fff',
                          fontSize: '12px',
                          cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>×</button>
                      </div>
                    ))}
                  </div>
                )}

                {/* New Images Preview */}
                {form.images.length > 0 && (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {form.images.map((img, i) => (
                      <div key={i} style={{ position: 'relative' }}>
                        <div style={{
                          width: '80px', height: '80px',
                          borderRadius: '8px',
                          background: `url(${URL.createObjectURL(img)}) center/cover`,
                          border: '2px solid rgba(232,213,183,0.4)',
                        }} />
                        <button type="button" onClick={() => removeNewImage(i)} style={{
                          position: 'absolute', top: '-8px', right: '-8px',
                          width: '22px', height: '22px',
                          borderRadius: '50%',
                          background: '#ef4444',
                          border: 'none',
                          color: '#fff',
                          fontSize: '12px',
                          cursor: 'pointer',
                        }}>×</button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload Area */}
                <label style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '32px',
                  borderRadius: '8px',
                  border: '2px dashed rgba(255,255,255,0.15)',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(232,213,183,0.4)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
                >
                  <span style={{ fontSize: '28px', marginBottom: '8px' }}>📷</span>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>انقر لإضافة صور</span>
                  <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px', marginTop: '4px' }}>JPG, PNG, WebP</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              {/* Messages */}
              {error && (
                <div style={{
                  padding: '12px 16px',
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: '8px',
                  color: '#ef4444',
                  fontSize: '14px',
                  marginBottom: '16px',
                }}>
                  {error}
                </div>
              )}
              {success && (
                <div style={{
                  padding: '12px 16px',
                  background: 'rgba(34,197,94,0.1)',
                  border: '1px solid rgba(34,197,94,0.3)',
                  borderRadius: '8px',
                  color: '#22c55e',
                  fontSize: '14px',
                  marginBottom: '16px',
                }}>
                  {success}
                </div>
              )}

              {/* Submit */}
              <button type="submit" disabled={saving} style={{
                width: '100%',
                background: saving ? 'rgba(232,213,183,0.4)' : 'linear-gradient(135deg, #e8d5b7, #c4a76c)',
                color: '#0a0a0a',
                border: 'none',
                padding: '14px',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '700',
                cursor: saving ? 'not-allowed' : 'pointer',
              }}>
                {saving ? 'جاري الحفظ...' : isEditing ? 'حفظ التعديلات' : 'إنشاء المشروع'}
              </button>
            </form>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            main { margin-left: 0 !important; padding: 16px !important; }
          }
        `}</style>
      </main>
    </div>
  )
}

export default AdminProjectForm
